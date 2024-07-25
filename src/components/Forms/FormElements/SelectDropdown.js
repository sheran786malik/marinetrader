import React from "react";
import { Field } from "formik";

const SelectDropdown = ({
  name,
  options,
  className,
  value,
  isFlag,
  isCurrencyField,
}) => {
  const flagImage = 'https://purecatamphetamine.github.io/country-flag-icons/3x2/';
  return (
    <Field as="select" name={name} className={className} value={value}>
      <option label={`Select a ${name}`}>Select a {name}</option>
      {options.map(({ id, name, currency_code, country_code }) => {
        return (
          <option
            key={id}
            value={id}
            label={isCurrencyField ? currency_code : name}
          >
            {(isFlag && country_code) &&
              <img
                src={`${flagImage}${country_code}.svg`}
                alt={`${name} flag`}
                className='w-6 h-6'
              />
            }
            {name}
          </option>
        );
      })}
    </Field>
  );
};

export default SelectDropdown;
