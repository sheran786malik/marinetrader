import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { SERVER_BASE_URL, advertPackages } from '../..';
import { AuthContext } from '../../Context/AuthContext';
import LoadingWrapper from '../../utils/LoadingWrapper';
import HomeHeading from '../HomeHeading';

import { Link } from 'react-router-dom';
import SpotLightListings from '../SpotLightListings/SpotLightListings';

const SpotLight = () => {
  // const { country, selectedCategory } = useContext(AuthContext);
  // const [loading, setLoading] = useState(true);
  const [homeSpotlights, setHomeSpotlights] = useState([]);
  // const [categorySpotlights, setCategorySpotlights] = useState([]);
  const [refresh, setRefresh] = useState(false);
  const [spotlightType, setSpotlightType] = useState('home');
  // const [make, setMake] = useState([]);
  // const [error, setError] = useState(null);
  const { country, selectedCategory } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  const [categorySpotlights, setCategorySpotlights] = useState([]);
  const [make, setMake] = useState([]);
  const [error, setError] = useState(null);
  const [ApiData, setResponseData] = useState(null);
  const [ConmakeName, setMakeName] = useState([]);
  console.log('HomeSpotlight', homeSpotlights);

  const getSpotlight = async (country, setData, url) => {
    try {
      const { data } = await axios.get(
        `${SERVER_BASE_URL}/${url}/spotlight?country=${
          country || 'United Kingdom'
        }&category_id=${selectedCategory?.id}`
      );

      setData(data.data);
      console.log('Url', url);
      console.log('categories Api', data);
      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  console.log('MAke Api');

  const fetchMake = async url => {
    try {
      console.log(
        'Selected Category ID:',
        `${SERVER_BASE_URL}/make?category_id=${selectedCategory?.id}`
      );

      const response = await fetch(
        `${SERVER_BASE_URL}/make?category_id=${selectedCategory?.id}`,
        {
          method: 'GET',
        }
      );

      if (!response.ok) {
        throw new Error('Failed to fetch make data');
      }

      const responseData = await response.json();
      console.log('Hello Make Data', responseData);

      const makes = responseData?.data;

      setMakeName(makes);

      setResponseData(responseData);
      setLoading(false);
    } catch (error) {
      setError(error.message);
    }
  };

  useEffect(() => {
    if (selectedCategory) {
      fetchMake();
    } else {
      setMake([]);
    }
  }, [selectedCategory]);

  console.log('Selected CAtegory', selectedCategory);
  console.log('Api data', ApiData);
  console.log('better', ConmakeName);

  useEffect(() => {
    getSpotlight(country?.countryName, setHomeSpotlights, 'home');
  }, [country]);

  useEffect(() => {
    getSpotlight(country?.countryName, setCategorySpotlights, 'category');
  }, [country, selectedCategory]);

  useEffect(() => {
    if (selectedCategory) {
      setSpotlightType('category');
    }
  }, [selectedCategory]);

  const cities = homeSpotlights.map(({ user }) => user?.city);

  console.log('cities:', cities);
  console.log('categories name', advertPackages);
  // SHow more button Logic
  const [showAll, setShowAll] = useState(false);

  const handleShowMore = () => {
    setShowAll(true);
  };
  console.log('categorySpotlights', categorySpotlights);
  const MakeName = categorySpotlights.map(({ make }) => make.name);
  const id = categorySpotlights.map(({ make }) => make.id);

  console.log('MakeName', MakeName);
  console.log('id', id);
  // console.log('Makeid', Makeid);
  const makeNames = MakeName;

  const handleFormSubmit = values => {
    const queryParams = new URLSearchParams();
    if (selectedCategory?.id)
      queryParams.append('category', selectedCategory?.id);
    if (values.make) queryParams.append('make', values.make);
    if (values.model) queryParams.append('model', values.model);
    if (values.type) queryParams.append('type', values.type);
    if (values.condition) queryParams.append('condition', values.condition);
    if (values.year) queryParams.append('year', values.year);

    return `/list${queryParams.toString() ? `?${queryParams.toString()}` : ''}`;
  };
  return (
    <div className='mt-16 relative min-h-[40vh]'>
      {/* {spotlightType == "category" ? (
        <HomeHeading
          heading="In The Spotlight"
          buttonText="Back To Home Spotlights"
          to="/"
          className="2xl:px-24 sm:px-10 px-6"
          onClick={() => setSpotlightType("home")}
        />
      ) : (
        ""
      )} */}

      <LoadingWrapper
        loading={loading}
        className='-top-1/2 xl:-translate-x-0 -translate-x-1/2'
      >
        <div className='2xl:px-24 sm:px-10 px-6 my-10 '>
          <>
            {ConmakeName.length > 0 && (
              <>
                <div className='flex justify-between items-center '>
                  <div>
                    <p className='text-[#11133D] text-[26px] font-semibold'>
                      Brands
                    </p>
                  </div>
                  <div>
                    <p className='text-[#0D1A8B] border-b hidden	border-[#0D1A8B]'>
                      View All Brands
                    </p>
                  </div>
                </div>

                <div className='flex justify-start items-start sm:overflow-x-auto overflow-x-scroll my-10'>
                  {ConmakeName.map((makeItem, index) => (
                    <div key={index} className='flex justify-start items-start'>
                      <Link
                        to={handleFormSubmit({
                          make: makeItem.id,
                          model: makeItem.model,
                          type: makeItem.type,
                          condition: makeItem.condition,
                          year: makeItem.year,
                        })}
                        className='w-[70px] h-[70px] md:w-[90px] md:h-[90px] rounded-full bg-[#E0DEEE] flex justify-center items-center m-2'
                      >
                        <p className='font-semibold text-[#11133D] md:text-base text-nowrap truncate text-ellipsis overflow-hidden'>
                          {makeItem.name}
                        </p>
                      </Link>
                    </div>
                  ))}
                </div>
              </>
            )}
          </>
        </div>

        {spotlightType == 'category' ? (
          categorySpotlights.length == 0 ? (
            <p className='min-h-[40vh] flex items-center justify-center mt-6'>
              No Category SpotLights Found
            </p>
          ) : (
            <>
              <HomeHeading
                heading='In The Spotlight'
                buttonText=''
                to='/'
                className='2xl:px-24 sm:px-10 px-6'
              />
              <div className='2xl:px-24 sm:px-10 px-6 mt-10 grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-10'>
                {categorySpotlights.map(
                  ({
                    id,
                    title,
                    price,
                    category_id,
                    images,
                    user,
                    advert_package_id,
                    advert_package,
                    make,
                    cities,
                    model,
                    subscription_plan_name,
                    category,
                    year,
                    company_logo,
                    country,
                  }) => (
                    <SpotLightListings
                      make={make}
                      model={model}
                      year={year}
                      user={user}
                      category={category}
                      key={id}
                      company_logo={company_logo}
                      country={country}
                      subscription_plan_name={subscription_plan_name}
                      cities={user.city}
                      id={id}
                      title={title}
                      category_id={category_id}
                      price={price}
                      image={images[0]?.image}
                      advertID={advert_package_id}
                      setRefresh={setRefresh}
                      advert_package={advert_package}
                    />
                  )
                )}
              </div>

              {/* <div className="text-center">
                <button className="text-[#8891B2] hover:bg-[#78809e] hover:text-white hover:border-white border-2 border-[#8891B2] py-3 px-5 rounded-lg mt-16">
                  Show More
                </button>
              </div> */}
            </>
          )
        ) : homeSpotlights.length == 0 ? (
          <p className='min-h-[40vh] flex items-center justify-center mt-6'>
            No Spotlight Adverts Found
          </p>
        ) : (
          <>
            <div className='2xl:px-24 sm:px-10 px-6 mt-5 grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-10'>
              {homeSpotlights
                .slice(0, showAll ? homeSpotlights.length : 10)
                .map(
                  ({
                    id,
                    title,
                    price,
                    category_id,
                    images,
                    advert_package_id,
                    advert_package,
                    make,
                    model,
                    user,
                    subscription_plan_name,
                    city,
                    category,
                    year,
                    country,
                    company_logo,
                  }) => (
                    <SpotLightListings
                      make={make}
                      model={model}
                      year={year}
                      category={category}
                      key={id}
                      subscription_plan_name={subscription_plan_name}
                      id={id}
                      cities={cities}
                      title={title}
                      category_id={category_id}
                      price={price}
                      country={country}
                      user={user}
                      company_logo={company_logo}
                      image={images[0]?.image}
                      advertID={advert_package_id}
                      setRefresh={setRefresh}
                      advert_package={advert_package}
                    />
                  )
                )}
            </div>
            {!showAll && homeSpotlights.length > 10 && (
              <div className='text-center'>
                <button
                  onClick={handleShowMore}
                  className='text-[#8891B2] hover:bg-[#78809e] hover:text-white hover:border-white border-2 border-[#8891B2] py-3 px-5 rounded-lg mt-16'
                >
                  Show More
                </button>
              </div>
            )}
          </>
        )}
      </LoadingWrapper>

      {/* <HomeHeading
        heading="Latest News"
        buttonText="View All"
        to="/"
        className="mt-16 2xl:px-24 sm:px-10 px-6"
      />
      <div className="2xl:px-24 sm:px-10 px-6 mt-10 grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-10">
        {newsData.map(({ id, newsDate, newsTitle, isNews, thumbnail }) => (
          <SpotLightListings
            key={id}
            newsDate={newsDate}
            newsTitle={newsTitle}
            isNews={isNews}
            thumbnail={thumbnail}
          />
        ))}
      </div> */}
    </div>
  );
};

export default SpotLight;
