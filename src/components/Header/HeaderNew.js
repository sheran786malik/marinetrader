import React, { useContext, useEffect, useState } from 'react';
import Skeleton from 'react-loading-skeleton';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { SERVER_BASE_URL } from '../..';
import { AuthContext } from '../../Context/AuthContext.js';
import { bars, logo } from '../../assets';
import { closeModal } from '../../utils/ModalOpeningClosingFunctions.js';
import { fetchOptions } from '../../utils/fetch/fetchData.js';
import { isUserLoggedIn } from '../../utils/isLoggedIn.js';
import FeedbackModal from '../Feedback/FeedbackModal.js';
import Modal from '../Modal.js';
import HeaderProfile from './HeaderComponents/HeaderProfile';
import HeaderUserFeatures from './HeaderComponents/HeaderUserFeatures';

const HeaderNew = ({ menuState, setMenuState, section }) => {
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
  const [loading, setLoading] = useState(true);

  const [error, setError] = useState(null);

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







 useEffect(() => {
    if (countryCode) {
      localStorage.setItem(
        'selectedCountry',
        `{"countryName":"","countryCode":"${countryCode}"}`
      );
      setSearchParams(prevParams => ({
        ...Object.fromEntries(prevParams.entries()),
        country: countryCode.toLowerCase(),
      }));
    }
  }, []);





  // useEffect(() => {

  //   if (country) {
  //     if (
  //       window?.location?.pathname == '/' ||
  //       window?.location?.pathname == `/${country?.countryCode?.toLowerCase()}`
  //     )
  //       navigate(`/${country?.countryCode?.toLowerCase()}`);
  //   }
  // }, [country]);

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
        console.log('Offers API data:', result);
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
    console.log('LocationPathName', location.pathname);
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
      {isLogged ? (
        <div className='flex w-full bg-white sm:py-3 py-2 gap-2 items-center border-b-2  sm:px-10 px-6'>
          <div className='flex flex-row justify-between items-center w-full'>
            <div>
              <div className='flex flex-row items-center gap-16'>
                <img
                  onClick={() => {
                    toggleMenu();
                  }}
                  className='sm:w-6 w-5 cursor-pointer'
                  src={bars}
                  alt='hamburger-menu'
                />
              </div>
            </div>
            <div className='flex'>
              <div className='flex flex-row'>
                <HeaderUserFeatures />
              </div>

              <div className='flex flex-row justify-end'>
                <Link
                  to='/userProfile'
                  onClick={toggleUserMenu}
                  className='flex items-center space-x-2 focus:outline-none'
                >
                  <div className='flex items-center'>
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
                  </div>
                  <HeaderProfile
                    user_name={user_name}
                    seller_type={seller_type}
                  />
                </Link>
              </div>
            </div>
          </div>
          {/* <div className="w-fullbg-white sm:py-3 py-2 flex gap-2 items-center justify-between border-b-2 2xl:px-24 sm:px-10 px-6">
              <div className=" flex items-center gap-16">
                <Link to="/">
                  {" "}
                  <img src={logo} className="w-28" />
                </Link>
              </div>
            </div> */}

          {/* <div className="lg:  extraSm:hidden items-center gap-16">
            <Link to="/">
              {" "}
              <img src={logo} className="w-28" />
            </Link>
          </div> */}
        </div>
      ) : (
        // </div>
        <div className='w-full bg-white sm:py-3 py-2 flex gap-2 items-center justify-between border-b-2 2xl:px-24  px-2'>
          <Link to='/'>
            {' '}
            <img src={logo} className='w-28' />
          </Link>

          <div className='flex flex-row items-center'>
            <>
              <img
                onClick={() => {
                  setHomePageMenu(!homePageMenu);
                }}
                className='sm:w-6 w-5 cursor-pointer lg:hidden block'
                src={bars}
                alt='hamburger-menu'
              />
              <li className='text-[#696E9D] lg:flex extraSm:hidden font-semibold hover:bg-[#F0F1FA] hover:text-[#0D1A8B] py-4 px-8 sm:hidden block'>
                <Link to='/login'>Log In</Link>
              </li>
              <div className='lg:flex hidden items-center gap-16'>
                {/* <Link to="/">
                {" "}
                <img src={logo} className="w-28" />
              </Link> */}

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
                  {/* <Link to="/">
                  <img
                    src={logo}
                    className="w-28 my-4 mx-8 extraSm:hidden "
                  />
                </Link> */}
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
          </div>
        </div>
      )}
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

export default HeaderNew;
