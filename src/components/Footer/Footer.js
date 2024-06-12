import React, { useContext, useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AuthContext } from '../../Context/AuthContext.js';
import { whiteLogo } from '../../assets';
import { isUserLoggedIn } from '../../utils/isLoggedIn.js';
import CustomDropdownMenu from '../CustomDropdownMenu.js';
import CountriesDropdown from '../Header/CountriesDropdown.js';
const Footer = () => {
  const [loading, setLoading] = useState(true);
  const { user, dispatch } = useContext(AuthContext);

  const isLogged = isUserLoggedIn();
  const { spotlightCountries } = useContext(AuthContext);

  const [countryCode, setCountryCode] = useState(
    JSON.parse(localStorage.getItem('selectedCountry'))?.countryCode || 'GB'
  );
  const [countryName, setCountryName] = useState(
    JSON.parse(localStorage.getItem('selectedCountry'))?.countryName || 'United Kingdom'
  );
  const [languageDropdownOpen, setLanguageDropdownOpen] = useState(false);
  const [searchParams, setSearchParams] = useSearchParams();

  const toggleLanguageDropdown = () => {
    setLanguageDropdownOpen(!languageDropdownOpen);
  };
  useEffect(() => {
    if (countryCode) {
      localStorage.setItem(
        'selectedCountry',
        `{"countryName":"","countryCode":"${countryCode}"}`
      );
      setSearchParams({ country: countryCode.toLowerCase() });
    }
  }, [countryCode]);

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
        const country_name = data?.address?.country ?? 'United Kingdom';

        // Check if the country code exists in the spotlight countries list
        const newSpotlightArray = spotlightCountries.map(e =>
          e.country_code.toUpperCase()
        );
        const countryCodenew = newSpotlightArray.includes(country_code)
          ? country_code
          : 'GB';

        // Setting the coordinates and address to state

        setCountryCode(country_code);
        setCountryName(country_name);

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
    <footer className='bg-[#11133D] text-white'>
      <div className='smallLg:px-24 px-5 mx-auto flex lg:flex-row flex-col smallLg:py-20 py-10 gap-4 justify-between'>
        {/* Column 1 */}
        <div className='w-full lg:w-1/4 mb-4 sm:mb-0 text-left'>
          <img src={whiteLogo} alt='Logo' className='mb-4 w-32' />
          <p className='text-sm leading-loose'>
            MarineTrader is a website designed for boat sellers to list and
            promote their boat quickly, easily and in order to achieve the best
            exposure and price possible.
          </p>
        </div>

        {/* Column 2 */}
        <div className='w-full sm:w-1/2 md:w-1/4 lg:w-1/12 mb-4 sm:mb-0'>
          <h4 className='text-lg font-semibold mb-6'>Quick Links</h4>
          <ul className='list-none'>
            <li>
              <Link>Home</Link>
            </li>
            <li className='mt-4'>
              <Link>About</Link>
            </li>
            <li className='mt-4'>
              <Link>Service</Link>
            </li>
            <li className='mt-4'>
              <Link>Contact</Link>
            </li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className='w-full sm:w-1/2 md:w-1/4 lg:w-1/12 mb-4 sm:mb-0'>
          <h4 className='text-lg font-semibold mb-6'>Coming soon</h4>
          <ul className='list-none'>
            <li>
              <Link>Watercraft</Link>
            </li>
            <li className='mt-4'>
              <Link>Directory</Link>
            </li>
            <li className='mt-4'>
              <Link>Events</Link>
            </li>
            <li className='mt-4'>
              <Link>News</Link>
            </li>
          </ul>
        </div>

        {/* Column 4 */}
      </div>
      <div className='flex md:flex-row flex-col md:items-center justify-between smallLg:px-24 px-5 py-7 border-t-[1px] border-white'>
        <p className='md:order-[0] order-1'>© 2023 Copyright Marine Trader</p>
        <div className='flex items-center gap-5 md:justify-normal justify-between md:mb-0 mb-7'>
          <div className='flex md:flex-row  gap-3 pt-2'>
            <Link>Privacy</Link>
            <Link>Terms Of Services</Link>
          </div>
          <div className='relative inline-block mr-7'>
            {/* <div className="flex items-center gap-7 ">
              <button
                onClick={toggleLanguageDropdown}
                className="flex items-center space-x-2 focus:outline-none"
              >
                <FaGlobe size={20} color="#fff" />
                <FaChevronDown size={12} color="#696E9D" />
              </button>
              <button
                onClick={toggleLanguageDropdown}
                className="flex items-center space-x-2 focus:outline-none"
              >
                <img src={flagUsa} className="w-6" />
                <FaChevronDown size={12} color="#696E9D" />
              </button>
            </div> */}

            {/* {languageDropdownOpen && (
              <div className="absolute w-max mt-2 -top-28 -left-20 bg-white text-black border rounded shadow-lg">
                <button className="py-2 px-3 flex items-center">
                  {" "}
                  <img src={flagUsa} className="w-6 mr-3" />
                  English
                </button>
                <button className="py-2 px-3 flex items-center">
                  {" "}
                  <img src={flagUsa} className="w-6 mr-3" />
                  French
                </button>
              </div>
            )} */}
            {isLogged ? (
              <></>
            ) : (
              <div className='h-[30px] w-[200px] md:my-0'>
                <CustomDropdownMenu
                  buttonToOpenMenu={
                    <div className='flex items-center'>
                      <img
                        className='w-10 h-10  object-contain mr-3'
                        src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${
                          countryCode || 'GB'
                        }.svg`}
                        alt={`Flag for ${countryCode}`}
                      />
                      <span className='text-lg text-[#8891B2] rounded-xl'>
                      {countryName}
                      </span>
                    </div>
                  }
                  children={
                    <CountriesDropdown
                      setCountryCode={setCountryCode}
                      dispatch={dispatch}
                    />
                  }
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
