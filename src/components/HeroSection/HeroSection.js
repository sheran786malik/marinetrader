import React, { useContext, useEffect, useState } from 'react';
import { useNavigate, useSearchParams,useLocation } from 'react-router-dom';
import { AuthContext } from '../../Context/AuthContext';
import { boatBg } from '../../assets';
import CategoryDropdown from '../CategoryDropdown/CategoryDropdown';

const HeroSection = () => {
  const navigate = useNavigate();
  const location = useLocation(); // Use useLocation hook here

  const { selectedCategory, make } = useContext(AuthContext);
  const [countryCode, setCountryCode] = useState(
    JSON.parse(localStorage.getItem('selectedCountry'))?.countryCode || 'GB'
  );
  // const [searchParams, setSearchParams] = useSearchParams();
  const [bgImage, setBgImage] = useState(boatBg);

  let country = countryCode;

  const handleFormSubmit = async values => {
    console.log('newValues', values);

    const queryParams = new URLSearchParams();

    // Append query parameters conditionally
    if (selectedCategory?.id)
      queryParams.append('category', selectedCategory?.id);
    if (values.make) queryParams.append('make', values.make);
    if (values.model) queryParams.append('model', values.model);
    if (values.type) queryParams.append('type', values.type);
    if (values.price_from) queryParams.append('price_from', values.price_from);
    if (values.price_to) queryParams.append('price_to', values.price_to);

    // Add countryCode to query parameters
    queryParams.append('country', country.toLowerCase());
    // Construct the final URL
    const queryString = queryParams.toString();
    console.log('queryString', queryString);
    navigate(`/list${queryString ? `?${queryString}` : ''}`);
    console.log(`Navigating to: /list${queryString ? `?${queryString}` : ''}`);
  };
  useEffect(() => {
    // Access and log current query parameters
    const params = new URLSearchParams(location.search);
    console.log('Current query parameters:', Object.fromEntries(params));
  }, []);

  const categoryBackgrounds = {
    jetski:
      'https://images.unsplash.com/photo-1648484983838-b47185140bee?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    commercial:
      'https://images.unsplash.com/photo-1518291920814-7c4e747d17db?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'boat-home': '',
    'small-craft':
      'https://images.unsplash.com/photo-1658878529562-00ec6a436ee5?q=80&w=1800&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    fishing:
      'https://images.unsplash.com/photo-1583249598754-b7a2f59651fb?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    'non-motor':
      'https://images.unsplash.com/photo-1444487233259-dae9d907a740?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    rib: 'https://images.unsplash.com/photo-1613993854053-151c103d3fb6?q=80&w=2038&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
  };

  let backgroundImg = boatBg;

  if (selectedCategory && categoryBackgrounds[selectedCategory?.name]) {
    backgroundImg = categoryBackgrounds[selectedCategory?.name];
  }

  useEffect(() => {
    backgroundImg = categoryBackgrounds[selectedCategory?.name];
  });

  return (
    <div className='relative hero-section-div bg-cover w-full lg:bg-top'>
      <img
        src={backgroundImg}
        className='h-[450px] object-cover w-full lg:block hidden'
      />
      <div className='lg:absolute top-1/4 2xl:px-24 sm:px-10 px-6 lg:py-0 sm:py-10 py-5'>
        <p className='text-white mb-3 flex items-center gap-3 sm:text-base text-sm'>
          {' '}
          <span className='bg-[#FFB800] h-[2px] w-12 inline-block'></span> Buy
          and Sell {selectedCategory?.name || 'Watercrafts'}
        </p>
        <p className='text-white sm:text-5xl text-3xl font-bold sm:leading-tight'>
          Freedom is Just <br className='sm:block hidden' /> An Anchor{' '}
          <span className='text-[#FFB800]'>Away</span>
        </p>
        <p className='text-white lg:w-6/12 w-full mt-3 sm:text-base text-sm'>
          Find Your Perfect {selectedCategory?.name || 'Watercraft'} Today!
        </p>
      </div>
      <div
        className='lg:absolute right-20 top-[17%] 
      lg:w-5/12 w-full lg:px-0 sm:px-10 px-4 lg:py-0 sm:py-10 pb-10 pt-0'
      >
        <CategoryDropdown
          onSubmit={handleFormSubmit}
          category={selectedCategory?.name}
          make={make}
        />
      </div>
    </div>
  );
};

export default HeroSection;
