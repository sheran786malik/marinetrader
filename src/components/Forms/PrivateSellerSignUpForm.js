import axios from 'axios';
import { ErrorMessage, Field } from 'formik';
import React, { useEffect, useState } from 'react';
import { GetCountries } from 'react-country-state-city/dist/cjs';
import { FaChevronDown, FaEye } from 'react-icons/fa';
import { eye } from '../../assets';
import { SERVER_BASE_URL } from '../../index.js';
import { fetchOptions } from '../../utils/fetch/fetchData';
import CountryRegionDropdown from '../CountryRegionDropdown';
import FileInput from './FormElements/FileInput';
import SelectDropdown from './FormElements/SelectDropdown';
import { AuthContext } from '../../Context/AuthContext';
import { useContext } from 'react';

const PrivateSellerSignUpForm = ({ setFieldValue, values }) => {
  const [countries, setCountries] = useState([]);
  const [currency, setCurrency] = useState([]);

  useEffect(() => {
    fetchOptions('currencies', setCurrency);
    GetCountries().then(result => {
      console.log(result);
      setCountries(result);
    });
  }, []);

  function getPhoneCodeByCountryName(countryName) {
    const country = countries.find(country => country.id === countryName || country?.iso2 == countryName);
    return country ? country?.phone_code : null;
  }
  const selected_country = JSON.parse(localStorage.getItem('selectedCountry'))?.country_code

  // Start
  // State Managment For Email & User
  const [timeoutId, setTimeoutId] = useState(null);
  const [timeoutIdUsername, setTimeoutIdUsername] = useState(null);

  const [emailValid, setEmailValid] = useState(null);
  const [usernameValid, setUsernameValid] = useState(null);

  const [responseEmailValue, setEmailResponseValue] = useState('');
  const [responseValueUsername, setResponseValueUsername] = useState('');

  // Email Validation
  const validateEmail = async email => {
    try {
      const response = await axios.post(`${SERVER_BASE_URL}/unique-email`, {
        email: email,
      });
      console.log('ErrorValidation', response.data);
      if (response.data && response.data.success !== true) {
        setEmailResponseValue(response.data.errors?.email[0]);
        console.log('ErrorValidation', response.data.errors?.email[0]);
      } else {
        setEmailResponseValue('');
      }

      setEmailValid(response.data.success);
      return response.data;
    } catch (error) {
      console.error('ErrorValidation', error);
      const { errors } = error?.response?.data;
      setEmailResponseValue(errors?.email[0]);
      setEmailValid(false);
      return null;
    }
  };

  const handleEmailChange = e => {
    const newEmail = e.target.value;
    setFieldValue('email', newEmail); // Update Formik state

    clearTimeout(timeoutId); // Clear any existing timeout

    // Set a new timeout to call validateEmail after 5 seconds
    const newTimeoutId = setTimeout(async () => {
      const validationResult = await validateEmail(newEmail);
      setEmailValid(validationResult?.isValid);
    }, 0);

    setTimeoutId(newTimeoutId);
  };
  // Validation For User_Name
  const validateUsername = async username => {
    try {
      const response = await axios.post(`${SERVER_BASE_URL}/unique-username`, {
        user_name: username,
      });
      console.log('UsernameValidation', response.data);
      if (response.data && response.data.success === false) {
        console.log('ErrorValidation', response.data.errors);
        setResponseValueUsername(response.data.errors?.user_name[0]);
      } else {
        setResponseValueUsername('');
      }

      // return response.data;
    } catch (error) {
      console.error('Error validating username:', error);
      setResponseValueUsername('Error validating username');
      const { errors } = error?.response?.data;
      setResponseValueUsername(errors?.user_name[0]);
      setUsernameValid(false);
      return null;
    }
  };

  const handleUsernameChange = e => {
    const newUsername = e.target.value;
    setFieldValue('user_name', newUsername); // Update Formik state

    clearTimeout(timeoutIdUsername); // Clear any existing timeout

    // Set a new timeout to call validateUsername after 5 seconds
    const newTimeoutId = setTimeout(async () => {
      const validationResult = await validateUsername(newUsername);
      setUsernameValid(validationResult?.isValid);
    }, 0);

    setTimeoutIdUsername(newTimeoutId);
  };

  // End

  const togglePasswordVisibility = (field, setFieldValue, values) => {
    setFieldValue(`showPassword${field}`, !values[`showPassword${field}`]);
  };

  const { spotlightCountries } = useContext(AuthContext);

  const filteredCountries = countries?.filter(country =>
    spotlightCountries?.some(spotlight => spotlight.country_code === country.iso2)
  );


  return (
    <>
      {/* Form rows */}
      <div className='flex gap-4 sm:flex-row flex-col'>
        <div className='w-full'>
          <Field
            type='text'
            name='name'
            placeholder='Full Name'
            className='border-[#CECED7] border-2 rounded-md p-3 w-full'
          />
          <ErrorMessage
            name='name'
            component='p'
            className='text-red-500 mt-1 ml-2'
          />
        </div>
        <div className='w-full'>
          <Field
            type='text'
            name='user_name'
            placeholder='User Name'
            className='border-[#CECED7] border-2 rounded-md p-3 w-full'
            value={values.user_name}
            onChange={handleUsernameChange}
            onBlur={handleUsernameChange}
          />
          {responseValueUsername && (
            <p className='text-red-500'>{responseValueUsername}</p>
          )}
          <ErrorMessage
            name='user_name'
            component='p'
            className='text-red-500 mt-1 ml-2'
          />
        </div>
      </div>

      <div className='flex gap-4 sm:flex-row flex-col'>
        <div className='w-full'>
          <Field
            type='text'
            name='building_number'
            placeholder='Building Number'
            className='border-[#CECED7] border-2 rounded-md p-3 w-full'
          />
          <ErrorMessage
            name='building_number'
            component='p'
            className='text-red-500 mt-1 ml-2'
          />
        </div>
        <div className='w-full'>
          <Field
            type='text'
            name='street_name'
            placeholder='Street Name'
            className='border-[#CECED7] border-2 rounded-md p-3 w-full'
          />
          <ErrorMessage
            name='street_name'
            component='p'
            className='text-red-500 mt-1 ml-2'
          />
        </div>
      </div>
      <CountryRegionDropdown />
      <div className='flex gap-4 sm:flex-row flex-col'>
        <div className='w-full relative'>
          {/* Country Code Dropdown */}
          <div className='flex items-center'>
            <div className='absolute left-2 flex items-center '>
              <Field
                value={getPhoneCodeByCountryName(values?.country)}
                as='select'
                name='calling_code'
                className='rounded-md py-2 w-full appearance-none sm:appearance-auto bg-white'
              >
                {filteredCountries.map(({ phone_code, iso2, id }) => (
                  <option key={id} value={phone_code}>
                    + {phone_code}
                  </option>
                ))}
              </Field>
              <FaChevronDown className=' block sm:hidden' size={12} />
            </div>

            {/* Phone Number Input */}
            <div className='w-full'>
              <Field
                type='tel'
                name='phone_no'
                placeholder='7700900077'
                className='border-[#CECED7] border-2 rounded-md p-3 pl-28 w-full bg-white'
              />
            </div>
          </div>
          <ErrorMessage
            name='phone_no'
            component='span'
            className='text-red-500'
          />
        </div>

        <div className='w-full'>
          <div className='flex items-center'>
            <FaChevronDown
              className='absolute right-6 block sm:hidden'
              size={12}
            />
            <SelectDropdown
              isCurrencyField={true}
              name='currency'
              options={currency}
              className='border-[#CECED7] border-2 rounded-md p-3 w-full appearance-none sm:appearance-auto bg-white'
            />
          </div>
          <ErrorMessage
            name='currency'
            component='span'
            className='text-red-500'
          />
        </div>
      </div>

      <div className='flex gap-4 sm:flex-row flex-col'>
        <div className='w-full'>
          <Field
            className='border-[#CECED7] border-2 rounded-md p-3 w-full'
            type='email'
            placeholder='Email Address'
            name='email'
            value={values.email}
            onChange={handleEmailChange}
            onBlur={handleEmailChange}
          />

          {responseEmailValue && <p className='text-red-500'>{responseEmailValue}</p>}

          <ErrorMessage
            name='email'
            component='span'
            className='text-red-500'
          />
        </div>

        <div className='w-full'>
          <Field
            className='border-[#CECED7] border-2 rounded-md p-3 w-full'
            type='email'
            placeholder='Confirm Email Address'
            name='confirmEmail'
          />
          <ErrorMessage
            name='confirmEmail'
            component='span'
            className='text-red-500'
          />
        </div>
      </div>

      <div className='flex gap-4 sm:flex-row flex-col'>
        <div className='relative w-full'>
          <Field
            type={values.showPassword1 ? 'text' : 'password'}
            name='password'
            placeholder='Password'
            className='border-[#CECED7] border-2 rounded-md p-3 w-full'
          />
          <img
            src={eye}
            alt='Toggle password visibility'
            className={`absolute right-3 top-4 w-5 cursor-pointer ${values.showPassword1 ? 'hidden' : 'block'
              }`}
            onClick={() => togglePasswordVisibility(1, setFieldValue, values)}
          />
          <span
            onClick={() => togglePasswordVisibility(1, setFieldValue, values)}
            className={`absolute right-3 top-[14px] w-5 cursor-pointer ${values.showPassword1 ? 'block' : 'hidden'
              }`}
          >
            {' '}
            <FaEye size={20} color='#11133D' />
          </span>
          <ErrorMessage
            name='password'
            component='p'
            className='text-red-500 mt-1 ml-2'
          />
        </div>

        <div className='relative w-full'>
          <Field
            type={values.showPassword2 ? 'text' : 'password'}
            name='password2'
            placeholder='Confirm Password'
            className='border-[#CECED7] border-2 rounded-md p-3 w-full'
          />
          <img
            src={eye}
            alt='Toggle password visibility'
            className={`absolute right-3 top-4 w-5 cursor-pointer ${values.showPassword2 ? 'hidden' : 'block'
              }`}
            onClick={() => togglePasswordVisibility(2, setFieldValue, values)}
          />
          <span
            onClick={() => togglePasswordVisibility(2, setFieldValue, values)}
            className={`absolute right-3 top-[14px] w-5 cursor-pointer ${values.showPassword2 ? 'block' : 'hidden'
              }`}
          >
            {' '}
            <FaEye size={20} color='#11133D' />
          </span>
        </div>
      </div>
      {/* Password strength requirements */}
      <li className='text-sm sm:w-6/12 sm:-indent-5'>
        Password must contain a special character, capital letter, and number
      </li>
      <div className='w-full'>
        <Field
          name='image_field'
          component={FileInput}
          label='Cover Photo'
          accept='image/jpeg, image/png'
          fieldName='image_field'
          furtherStyles='top-3'
        />
        <p className='mt-2 font-medium'>Upload an image of 156x156</p>
      </div>
    </>
  );
};

export default PrivateSellerSignUpForm;
