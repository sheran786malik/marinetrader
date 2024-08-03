import React, { useContext, useEffect, useState } from 'react';
import Skeleton from 'react-loading-skeleton';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { SERVER_BASE_URL } from '../..';
import { AuthContext } from '../../Context/AuthContext.js';
import
  {
    ActiveNotificationIcon,
    adminAlertsIcon,
    bars,
    logo,
    notificationIcon,
  } from '../../assets';
import { closeModal } from '../../utils/ModalOpeningClosingFunctions.js';
import { fetchOptions } from '../../utils/fetch/fetchData.js';
import { isUserLoggedIn } from '../../utils/isLoggedIn.js';
import FeedbackModal from '../Feedback/FeedbackModal.js';
import Modal from '../Modal.js';

const Header = ({ menuState, setMenuState }) => {
  const { selectedCategory } = useContext(AuthContext);
  const { country } = useContext(AuthContext);
  const { spotlightCountries } = useContext(AuthContext);
  console.log('SpotLight Countries', spotlightCountries);
  console.log('Auth', AuthContext);
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const isLogged = isUserLoggedIn();
  const [homePageMenu, setHomePageMenu] = useState(false);

  const [countryCode, setCountryCode] = useState(
    JSON.parse(localStorage.getItem('selectedCountry'))?.country_code || 'GB'
  );
  const { user, dispatch } = useContext(AuthContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const [data, setData] = useState(null);
  const [pendingOffers, setPendingOffers] = useState(null);
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

  console.log('NewLogCountryInSearchParams', searchParams);

  useEffect(() => {
    if (country) {
      setCountryCode(country.countryCode);
    }
  }, [country]);

  useEffect(() => {
    if (!localStorage.getItem('selectedCountry')) {
      requestGeolocationPermission();
    } else {
      let choosenCountry = JSON.parse(localStorage.getItem('selectedCountry'));
      setCountryCode(choosenCountry?.country_code ?? 'GB');
    }
  }, []);

  let location = useLocation
  useEffect(() => {
    // Access and log current query parameters
    const params = new URLSearchParams(location.search);
    console.log('Current query parameters:', Object.fromEntries(params));
  }, [location.search]);


  // useEffect(() => {
  //   if (countryCode) {
  //     localStorage.setItem(
  //       'selectedCountry',
  //       `{"countryName":"","countryCode":"${countryCode}"}`
  //     );
  //     setSearchParams({ country: countryCode.toLowerCase() });
  //   }
  // }, [countryCode]);

  // useEffect(() => {
  //   if (country) {
  //     if (window?.location?.pathname == '/' || window?.location?.pathname == `/${country?.countryCode?.toLowerCase()}`)
  //       navigate(`/${country?.countryCode?.toLowerCase()}`)
  //   }

  // }, [country])

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          throw new Error('No token found');
        }

        const response = await fetch(`${SERVER_BASE_URL}/offer`, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
        });

        console.log('Response status:', response.status); // Log the status code
        console.log('Response:', response);

        if (!response.ok) {
          const responseText = await response.text();
          console.error('Failed to fetch offers data:', responseText);
          throw new Error('Failed to fetch offers data');
        }

        const result = await response.json();
        setData(result.data);
        setPendingOffers(result.data?.filter((offer) => offer.status === 'pending'));
        console.log('Offers API data 000:', result);
      } catch (error) {
        setError(error.message);
        console.error('Fetch error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOffers();
  }, []);
  const { user_name, seller_type, image_field, company_logo } = Object(user);

  console.log('User', user);
  const toggleLanguageDropdown = () => {
    setLanguageDropdownOpen(!languageDropdownOpen);
  };

  const toggleUserMenu = () => {
    setUserMenuOpen(!userMenuOpen);
  };

  const toggleMenu = () => {
    // Example logic to toggle menu state
    setMenuState(!menuState);
  };

  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false);

  const paths = ['/'];

  const IsHomePage = () => {
    const location = useLocation();
    return paths.includes(location.pathname);
  };

  const [adminNotifications, setAdminNotifications] = useState([]);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    fetchOptions('notification', data => {
      console.log('Notifications fetched:', data);

      // Sort notifications based on created_at timestamp
      const sorterAdminNotifications = data
        ?.sort((a, b) => new Date(b?.created_at) - new Date(a?.created_at))
        .filter(item => item?.type?.name == 'admin_alert');
      setAdminNotifications(sorterAdminNotifications);
      const notifications = data
        ?.sort((a, b) => new Date(b?.created_at) - new Date(a?.created_at))
        .filter(item => item?.type?.name !== 'admin_alert');
      setNotifications(notifications);
    });
  }, []);

  const [coordinates, setCoordinates] = useState(null);
  useEffect(() => {
    if (!localStorage.getItem('selectedCountry')) {
      requestGeolocationPermission();
    }
  }, []);

  function requestGeolocationPermission() {
    if (navigator.permissions) {
      navigator.permissions
        .query({ name: 'geolocation' })
        .then(function (permissionStatus) {
          if (permissionStatus.state === 'granted') {
            getCurrentPosition();
          } else if (permissionStatus.state === 'prompt') {
            navigator.geolocation.getCurrentPosition(
              getCurrentPosition,
              showError
            );
          } else {
            setCoordinates('Geolocation permission denied.');
            setLoading(false);
          }
        });
    } else if (navigator.geolocation) {
      getCurrentPosition();
    } else {
      setCoordinates('Geolocation is not supported by this browser.');
      setLoading(false);
    }
  }

  function getCurrentPosition() {
    navigator.geolocation.getCurrentPosition(
      (function (s) {
        return function (position) {
          showPosition(position, s);
        };
      })(spotlightCountries),
      showError
    );
  }

  function showPosition(position, spotlightCountries) {
    console.log('arryspot', spotlightCountries);
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;

    // Immediately set loading to true when function starts
    // setLoading(true);

    // Sending a GET request to the Nominatim API
    fetch(url, spotlightCountries)
      .then(response => {
        if (!response.ok) {
          throw new Error('Failed to fetch address');
        }
        return response.json();
      })
      .then(data => {
        // Extracting the address from the response
        const country_code = data?.address?.country_code?.toUpperCase() ?? 'GB';

        // Check if the country code exists in the spotlight countries list
        const newSpotlightArray = spotlightCountries.map(e =>
          e.country_code.toUpperCase()
        );
        const countryCodenew = newSpotlightArray.includes(country_code)
          ? country_code
          : 'GB';

        // Setting the coordinates and address to state

        setCountryCode(country_code);

        setLoading(false);
      })
      .catch(error => {
        console.error('Error', error);

        // Handling any errors
        setCoordinates('Error fetching address.');
        setLoading(false);
      });
  }

  function showError(error) {
    switch (error.code) {
      case error.PERMISSION_DENIED:
        setCoordinates('User denied the request for Geolocation.');
        break;
      case error.POSITION_UNAVAILABLE:
        setCoordinates('Location information is unavailable.');
        break;
      case error.TIMEOUT:
        setCoordinates('The request to get user location timed out.');
        break;
      case error.UNKNOWN_ERROR:
        setCoordinates('An unknown error occurred.');
        break;
      default:
        setCoordinates('An error occurred.');
    }
    setLoading(false);
  }

  return (
    <>
      <div
        className={`bg-white sm:py-3 py-2 flex gap-2 items-center border-b-2 ${
          isLogged
            ? 'justify-between sm:px-10 px-6'
            : 'justify-between border-b-2 2xl:px-24 sm:px-10 px-6'
        }`}
      >
        {isLogged ? (
          <>
            <img
              onClick={() => {
                toggleMenu();
              }}
              className='sm:w-6 w-5 cursor-pointer'
              src={bars}
              alt='hamburger-menu'
            />
          </>
        ) : (
          <>
            <img
              onClick={() => {
                setHomePageMenu(!homePageMenu);
              }}
              className='sm:w-6 w-5 cursor-pointer lg:hidden block'
              src={bars}
              alt='hamburger-menu'
            />
            <div className='lg:flex hidden items-center gap-16'>
              <Link to='/'>
                {' '}
                <img src={logo} className='w-28' />
              </Link>

              {/* <ul className="flex items-center gap-10">
                {/* <li className="text-[#696E9D]">
                  <Link to="/watercraft">WaterCraft</Link>
                </li> */}
              {/* <li className="text-[#696E9D]">
                  <Link to="/directory">Directory</Link>
                </li>
                <li className="text-[#696E9D]">
                  <Link to="/news">News</Link>
                </li>
                <li className="text-[#696E9D]">
                  <Link to="/events">Events</Link>
                </li>
              </ul> */}
            </div>
            <div
              className={`w-72 p-4 px-0 pb-20 left-0 lg:hidden bg-white fixed top-0 bottom-0  z-[20] text-sm lg:-translate-x-0 transition-transform ${
                homePageMenu ? '-translate-x-0' : '-translate-x-96'
              }`}
            >
              <div className='text-center mt-10'>
                <Link to='/'>
                  <img
                    src={logo}
                    className='w-28 my-4 mx-8 extraSm:hidden lg:block'
                  />
                </Link>
                <Link
                  to='/register'
                  className='bg-[#0D1A8B] text-white text-sm sm:text-base lg:hidden items-center rounded-md p-5'
                >
                  Advertise your Watercraft
                </Link>
              </div>

              <ul className='flex flex-col mt-10 w-full'>
                {/* <li className="text-[#696E9D] font-semibold  hover:bg-[#F0F1FA] hover:text-[#0D1A8B] py-4 px-8">
                  <Link to="/watercraft">WaterCraft</Link>
                </li> */}
                {/* <li className='text-[#696E9D] font-semibold hover:bg-[#F0F1FA] hover:text-[#0D1A8B] py-4 px-8'>
                  <Link to='/directory'>Directory</Link>
                </li>
                <li className='text-[#696E9D] font-semibold hover:bg-[#F0F1FA] hover:text-[#0D1A8B] py-4 px-8'>
                  <Link to='/news'>News</Link>
                </li>
                <li className='text-[#696E9D] font-semibold hover:bg-[#F0F1FA] hover:text-[#0D1A8B] py-4 px-8'>
                  <Link to='/events'>Events</Link>
                </li> */}
                <li className='text-[#696E9D] font-semibold hover:bg-[#F0F1FA] hover:text-[#0D1A8B] py-4 px-8 sm:hidden block'>
                  <Link to='/login'>Log In</Link>
                </li>
              </ul>
            </div>
          </>
        )}

        <div
          className={`flex justify-center ${
            isLogged ? '' : 'items-center'
          } relative`}
        >
          {/* Language Dropdown */}
          {/* {IsHomePage() ? (
            <div className='relative inline-block sm:mr-7 mr-4 '>
              <CustomDropdownMenu
                buttonToOpenMenu={
                  <>
                    <img
                      className='sm:w-1 sm:h-1 w-8 h-8 object-contain block'
                      src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${
                        countryCode || 'GB'
                      }.svg`}
                    />
                  </>
                }
                children={
                  <CountriesDropdown
                    setCountryCode={setCountryCode}
                    dispatch={dispatch}
                  />
                }
              />
            </div>
          ) : (
            ''
          )} */}

          {/* <GoogleTranslate /> */}

          {/* Bell and Notification Icons */}
          {isLogged ? (
            <div className='flex items-center space-x-4 mr-7'>
              {/* <Link to='/offers'>
                <img src={offerIcon} className='sm:w-10 w-8' />
              </Link> */}
              {/* <div className='flex items-center justify-center mx-5'>
                <Link to='/offers'>
                  <p className='text-[#0D1A8B] font-medium leading-none'>
                    Offers
                  </p>
                </Link>

                <p className='w-[24px] h-[18px] border rounded-full mt-0 ml-1 text-[10px] text-[#FFFFFF] bg-[#FF4A6B] flex justify-center items-center leading-none'>
                {data ? data.length : 0}
                </p>
                
              </div> */}
              <div>
                <div className='flex items-center justify-center mx-5'>
                  <Link to='/offers'>
                    <p className='text-[#0D1A8B] font-medium leading-none'>
                      Offers
                    </p>
                  </Link>

                  {pendingOffers?.length > 0 && (
                    <p className='w-[24px] h-[18px] border rounded-full mt-0 ml-1 text-[10px] text-[#FFFFFF] bg-[#FF4A6B] flex justify-center items-center leading-none'>
                      {pendingOffers.length}
                    </p>
                  )}
                </div>
                {data && data.length > 0
                  ? data.map((offer, index) => (
                      <div key={index}>
                        <p>{offer.title}</p>
                      </div>
                    ))
                  : ''}
              </div>

              <Link to='/notifications'>
                <img
                  src={
                    notifications?.length == 0
                      ? notificationIcon
                      : ActiveNotificationIcon
                  }
                  className='sm:w-10 w-8 mx-5'
                />
              </Link>

              {adminNotifications?.length > 0 && (
                <Link to='/adminAlerts'>
                  <div
                    className='sm:w-10 w-8 p-1'
                    style={{
                      backgroundColor: '',
                      borderRadius: 7,
                    }}
                  >
                    <img src={adminAlertsIcon} className='sm:w-10 w-8' />
                  </div>
                </Link>
              )}
              {isLogged ? (
                // <FaCog
                //   className='cursor-pointer'
                //   onClick={() => openModal(setIsFeedbackModalOpen)}
                //   size={24}
                //   color='#0D1A8B'
                // />
                <></>
              ) : (
                ''
              )}
            </div>
          ) : (
            <div className='flex items-center gap-7'>
              {/* <Link to="/">
                <img
                  src={logo}
                  className="w-28 my-2 mx-4 extraSm:block lg:h"
                />
              </Link> */}
              <Link
                to='/login'
                className='bg-[#0D1A8B] text-white text-sm sm:text-base lg:hidden items-center rounded-md p-5'
              >
                Advertise your Watercraft
              </Link>
            </div>
          )}

          {/* User Picture and Menu */}
          {isLogged ? (
            <div className='relative inline-block '>
              <Link
                to='/userProfile'
                onClick={toggleUserMenu}
                className='flex items-center space-x-2 focus:outline-none'
              >
                <div className='flex items-center justify-start gap-3 text-left'>
                  {image_field || company_logo ? (
                    <img
                      src={image_field || company_logo}
                      className='w-10 h-10  rounded-full object-cover object-top'
                    />
                  ) : (
                    <Skeleton
                      className='w-10 h-10 block'
                      circle={true}
                      containerClassName='w-10 h-10 block'
                    />
                  )}

                  {/* <div className='hidden sm:block'>
                    <p className='text-[#151D48] items-center font-semibold text-left flex gap-2'>
                      <span className='min-w-20'>
                        {user_name || <Skeleton />}
                      </span>
                      <FaChevronDown size={12} /> 
                    </p>
                    <span className='text-[#737791] text-sm capitalize'>
                      {seller_type || <Skeleton />}
                    </span>
                  </div> */}
                </div>
              </Link>
            </div>
          ) : (
            ''
          )}
        </div>
      </div>
      {homePageMenu ? (
        <div
          onClick={() => {
            setHomePageMenu(!homePageMenu);
          }}
          className='fixed inset-0 w-full bg-black bg-opacity-40 z-10 xl:hidden block'
        ></div>
      ) : (
        ''
      )}

      <Modal
        isOpen={isFeedbackModalOpen}
        onClose={() => closeModal(setIsFeedbackModalOpen)}
        opacity='bg-opacity-40'
        padding='p-6'
        width='md:w-9/12 w-full'
      >
        <FeedbackModal onClick={() => closeModal(setIsFeedbackModalOpen)} />
      </Modal>
    </>
  );
};

export default Header;
