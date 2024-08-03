import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../Context/AuthContext';

const FooterCountriesDropdown = ({ setCountryCode, dispatch }) => {
  const { spotlightCountries } = useContext(AuthContext);
  const [selectedCountry, setSelectedCountry] = useState(
    JSON.parse(localStorage.getItem('selectedCountry')) || {}
  );

  useEffect(() => {
    // Update localStorage when selectedCountry changes
    localStorage.setItem('selectedCountry', JSON.stringify(selectedCountry));
    console.log(selectedCountry);
  }, [selectedCountry]);

  const handleCountrySelection = (name, country_code) => {
    setCountryCode(country_code);
    console.log(selectedCountry);
    setSelectedCountry({ countryName: name, countryCode: country_code, country_code: country_code });
    console.log(selectedCountry);
    dispatch({
      type: 'SELECTED_COUNTRY',
      payload: { countryName: name, countryCode: country_code, country_code: country_code },
    });
  };

  const flagImage =
    'https://purecatamphetamine.github.io/country-flag-icons/3x2/';

  return (
    // <div className='absolute z-50 max-h-80 overflow-y-auto bg-white shadow-lg rounded-lg px-4 py-2 min-w-xs sm:right-0 lg:right-0'>
    <div className='absolute bottom-0	z-50 max-h-80 overflow-y-auto bg-white shadow-lg rounded-lg px-4 py-2 min-w-xs sm:left-0 lg:left-0'>
      {spotlightCountries.map(({ name, country_code }) => (
        <div
          key={name}
          onClick={() => handleCountrySelection(name, country_code)}
          onTouchStart={() => handleCountrySelection(name, country_code)}
        >
          <label className='flex cursor-pointer items-center gap-2 text-[#11133D] whitespace-nowrap mb-2 text-sm font-medium'>
            <img
              src={`${flagImage}${country_code}.svg`}
              alt={`${name} flag`}
              className='w-6 h-6'
            />
            {name}
          </label>
        </div>
      ))}
    </div>
  );
};

export default FooterCountriesDropdown;
