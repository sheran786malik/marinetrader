import React, { useContext, useEffect, useState } from "react";
import {
  FaAddressBook,
  FaCalendarAlt,
  FaClipboardList,
  FaEnvelope,
  FaHome,
  FaNewspaper,
  FaSignOutAlt,
  FaStore,
} from "react-icons/fa";
import { Link, NavLink, useLocation, useSearchParams } from "react-router-dom";
import { AuthContext } from "../../Context/AuthContext";

import { logo } from "../../assets";
import {
  closeModal,
  openModal,
} from "../../utils/ModalOpeningClosingFunctions";
import CustomDropdownMenu from "../CustomDropdownMenu.js";
import CountriesDropdown from "../Header/CountriesDropdown.js";
import Modal from "../Modal";
import SignOutModal from "../SignOutModal";
import GoogleTranslate from "../Header/GoogleTranslate";
import SelectDropdown from "../Forms/FormElements/SelectDropdown";
import { Form, Formik } from "formik";

const VerticalMenu = ({ menuState, setMenuState, section }) => {

  const { country } = useContext(AuthContext);
  const [isSignOutModalOpen, setIsSignOutModalOpen] = useState(false);
  const { spotlightCountries } = useContext(AuthContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const { dispatch, user } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const toggleMenu = () => {
    setMenuState(!menuState);
  };

  const href = window.location.pathname

  const [countryCode, setCountryCode] = useState(
    JSON.parse(localStorage.getItem("selectedCountry"))?.country_code || "GB"
  );

  const [selectedCountry, setSelectedCountry] = useState(
    JSON.parse(localStorage.getItem('selectedCountry')) || {}
  );
  useEffect(() => {
    localStorage.setItem('selectedCountry', JSON.stringify(selectedCountry));
  }, [selectedCountry]);

  const handleCountrySelection = (name, country_code) => {
    setCountryCode(country_code);
    console.log(selectedCountry);
    setSelectedCountry({ countryName: name, country_name: name, countryCode: country_code, country_code: country_code });
    console.log(selectedCountry);
    dispatch({
      type: 'SELECTED_COUNTRY',
      payload: { countryName: name, country_name: name, countryCode: country_code, country_code: country_code },
    });
    window.location.reload();
  };

  const flagImage =
    'https://purecatamphetamine.github.io/country-flag-icons/3x2/';

  const paths = [
    "/",
    "/:id/list",
    "/list",
    "/:id/itemDetails",
    "/itemDetails",
    "/:id",
  ];

  // useEffect(() => {
  //   if (countryCode) {
  //     localStorage.setItem(
  //       "selectedCountry",
  //       `{"countryName":"","countryCode":"${countryCode}"}`
  //     );
  //     setSearchParams({ country: countryCode.toLowerCase() });
  //   }
  // }, [countryCode]);

  const [coordinates, setCoordinates] = useState(null);
  useEffect(() => {
    if (!localStorage.getItem("selectedCountry")) {
      requestGeolocationPermission();
    }
  }, []);

  function requestGeolocationPermission() {
    if (navigator.permissions) {
      navigator.permissions
        .query({ name: "geolocation" })
        .then(function (permissionStatus) {
          if (permissionStatus.state === "granted") {
            getCurrentPosition();
          } else if (permissionStatus.state === "prompt") {
            navigator.geolocation.getCurrentPosition(
              getCurrentPosition,
              showError
            );
          } else {
            setCoordinates("Geolocation permission denied.");
            setLoading(false);
          }
        });
    } else if (navigator.geolocation) {
      getCurrentPosition();
    } else {
      setCoordinates("Geolocation is not supported by this browser.");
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
    console.log("arryspot", spotlightCountries);
    const latitude = position.coords.latitude;
    const longitude = position.coords.longitude;

    const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;

    // Immediately set loading to true when function starts
    // setLoading(true);

    // Sending a GET request to the Nominatim API
    fetch(url, spotlightCountries)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch address");
        }
        return response.json();
      })
      .then((data) => {
        // Extracting the address from the response
        const country_code = data?.address?.country_code?.toUpperCase() ?? "GB";

        // Check if the country code exists in the spotlight countries list
        const newSpotlightArray = spotlightCountries.map((e) =>
          e.country_code.toUpperCase()
        );
        const countryCodenew = newSpotlightArray.includes(country_code)
          ? country_code
          : "GB";

        // Setting the coordinates and address to state

        setCountryCode(country_code);

        setLoading(false);
      })
      .catch((error) => {
        console.error("Error", error);

        // Handling any errors
        setCoordinates("Error fetching address.");
        setLoading(false);
      });
  }

  function showError(error) {
    switch (error.code) {
      case error.PERMISSION_DENIED:
        setCoordinates("User denied the request for Geolocation.");
        break;
      case error.POSITION_UNAVAILABLE:
        setCoordinates("Location information is unavailable.");
        break;
      case error.TIMEOUT:
        setCoordinates("The request to get user location timed out.");
        break;
      case error.UNKNOWN_ERROR:
        setCoordinates("An unknown error occurred.");
        break;
      default:
        setCoordinates("An error occurred.");
    }
    setLoading(false);
  }

  const IsHomePage = () => {
    const location = useLocation();

    // Check if the current location pathname is in the static paths
    if (paths.includes(location.pathname)) {
      return true;
    }

    // Check if the current location pathname starts with "/itemDetails/"
    if (location.pathname.startsWith("/listings/")) {
      return true;
    }

    // Check if the current path matches any of the paths in the array
    const isDynamicPath = paths.some((path) => {
      // Use a regular expression to match dynamic routes like "/:id"
      const regex = new RegExp(
        "^" + path.replace(/:[^\s/]+/g, "(\\d{1,2}|[a-zA-Z]{2})") + "$"
      );
      return regex.test(location.pathname);
    });

    return isDynamicPath;
  };

  const { phone_no, email, seller_type } = Object(user);

  return (
    <>
      <div
        id="sidebar-menu"
        className={`w-72 ${IsHomePage() ? "" : "dashboard-page"
          } p-4 pb-20 bg-white fixed top-0 bottom-0 overflow-y-scroll h-screen z-[20] text-sm  transition-transform ${menuState ? "-translate-x-0" : " -translate-x-96"
          } `}
      >
        <div className="flex justify-center mb-20">
          <Link to="/">
            <img src={logo} className="w-28 my-2 mx-4 " />
          </Link>
        </div>
        <nav className="relative flex w-full flex-col justify-between">
          <ul>
            <li className="mb-4">
              <NavLink
                to="/dashboard"
                className={`${href == '/dashboard' ? 'bg-gray-200' : ""} flex items-center py-4 px-4 text-[#8891B2] rounded-xl hover:bg-gray-100`}
              >
                <FaHome className="mr-3" size={18} />
                Dashboard
              </NavLink>
            </li>
            <li className="mb-4">
              <NavLink
                to="/selling"
                className={`${href == '/selling' ? 'bg-gray-200' : ""} flex items-center py-4 px-4 text-[#8891B2] rounded-xl hover:bg-gray-100`}

              >
                <FaStore className="mr-3" size={18} />
                Sell A Watercraft
              </NavLink>
            </li>
            {/* <li className='mb-4'>
              <NavLink
                to='/directory'
                className='flex items-center py-4 px-4 text-[#8891B2] rounded-xl hover:bg-gray-200'
              >
                <FaAddressBook className='mr-3' size={18} />
                Directory
              </NavLink>
            </li> */}
            {/* <li className='mb-4'>
              <NavLink
                to='/news'
                className='flex items-center py-4 px-4 text-[#8891B2] rounded-xl hover:bg-gray-200'
              >
                <FaNewspaper className='mr-3' size={18} />
                News
              </NavLink>
            </li> */}
            {/* <li className='mb-4'>
              <NavLink
                to='/events'
                className='flex items-center py-4 px-4 text-[#8891B2] rounded-xl hover:bg-gray-200'
              >
                <FaCalendarAlt className='mr-3' size={18} />
                Events
              </NavLink>
            </li>{' '} */}
            {seller_type != "private seller" ? (
              <li className="mb-4">
                <NavLink
                  to="/subscriptions"
                  className={`${href == '/subscriptions' ? 'bg-gray-200' : ""} flex items-center py-4 px-4 text-[#8891B2] rounded-xl hover:bg-gray-100`}
                  >
                  <FaClipboardList className="mr-3" size={18} />
                  Subscriptions
                </NavLink>
              </li>
            ) : (
              ""
              )}
            <li className="mb-4">
              <NavLink
                to="/contact"
                className={`${href == '/contact' ? 'bg-gray-200' : ""} flex items-center py-4 px-4 text-[#8891B2] rounded-xl hover:bg-gray-100`}
              >
                <FaEnvelope className="mr-3" size={18} />
                Contact MT
              </NavLink>
            </li>
            <li
              className="flex cursor-pointer items-center py-4 px-4 text-[#8891B2] rounded-xl hover:bg-gray-200"
              onClick={() => openModal(setIsSignOutModalOpen)}
            >
              <FaSignOutAlt className="mr-3" size={18} /> Sign Out
            </li>
            {/* <li className='mb-4'>
            
              <CustomDropdownMenu
                buttonToOpenMenu={
                  <>
                    <img
                      className='w-10 ms-5 mt-5 h-10 object-contain block'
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
            </li> */}
            <div className="my-4">
              <CountriesDropdown
                value={countryCode}
                setCountryCode={setCountryCode}
                dispatch={dispatch}
              />
            </div>
          </ul>

          <div className="relative text-white h-10 z-50">
            <GoogleTranslate />
          </div>
        </nav>
      </div>

      {menuState ? (
        <div
          onClick={() => {
            toggleMenu();
          }}
          className="fixed inset-0 w-full bg-black bg-opacity-40 z-10  block"
        ></div>
      ) : (
        ""
      )}

      <Modal
        isOpen={isSignOutModalOpen}
        onClose={() => closeModal(setIsSignOutModalOpen)}
        opacity="bg-opacity-40"
        padding="p-6"
      >
        <SignOutModal
          setMenuState={setMenuState}
          onClick={() => {
            setMenuState(false);
            closeModal(setIsSignOutModalOpen);
          }}
        />
      </Modal>
    </>
  );
};
console.log("🚀 ~ VerticalMenu ~ window.location.href:", window.location.href)

export default VerticalMenu;
