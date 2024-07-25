import React, { useContext, useEffect, useMemo, useState } from 'react';
import { AuthContext } from '../../Context/AuthContext';

const CountriesDropdown = ({ setCountryCode, dispatch, value }) => {
  const { spotlightCountries } = useContext(AuthContext);
  console.log("🚀 ~ CountriesDropdown ~ spotlightCountries:", spotlightCountries)
  const [isOpen, setIsOpen] = useState(false);

  const selectedCountry = useMemo(() => {
    return spotlightCountries?.find(itm => itm?.country_code == value);
  }, [spotlightCountries, value]);
  useEffect(() => {
    if (selectedCountry) {
      localStorage.setItem('selectedCountry', JSON.stringify(selectedCountry));
    }
  }, [selectedCountry]);

  const handleCountrySelection = (name, country_code, id) => {
    setCountryCode(country_code);
    dispatch({
      type: 'SELECTED_COUNTRY',
      payload: { countryName: name, countryCode: country_code },
    });
    setIsOpen(false);
  };

  const flagImage = 'https://purecatamphetamine.github.io/country-flag-icons/3x2/';

  return (
    <div className="relative inline-block w-64">
      <div
        className="border border-gray-300 rounded-md p-2 flex items-center justify-between cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        {selectedCountry?.id ? (
          <div className="flex items-center">
            <img
              src={`${flagImage}${selectedCountry.country_code}.svg`}
              alt={`${selectedCountry.name} flag`}
              className="w-6 h-6 mr-2"
            />
            <span>{selectedCountry.name}</span>
          </div>
        ) : (
          <span>Select a country</span>
        )}
        <svg
          className="w-4 h-4 ml-2"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M19 9l-7 7-7-7"
          ></path>
        </svg>
      </div>

      {isOpen && (
        <div className="absolute z-[9999999] mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-80 overflow-y-auto">
          {spotlightCountries.map(({ id, name, country_code }) => (
            <div
              key={id}
              onClick={() => handleCountrySelection(name, country_code, id)}
              className="flex items-center p-2 cursor-pointer hover:bg-gray-100"
            >
              <img
                src={`${flagImage}${country_code}.svg`}
                alt={`${name} flag`}
                className="w-6 h-6 mr-2"
              />
              <span>{name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CountriesDropdown;
