import { faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useContext, useEffect, useState } from 'react';
import { GetCountries } from 'react-country-state-city/dist/cjs';
import { FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../Context/AuthContext';
import { userProfile } from '../../assets';

const SpotLightListings = ({
  id,
  title,
  price,
  isFeatured,
  isNews,
  newsTitle,
  cities,
  newsDate,
  advert,
  thumbnail,
  category_id,
  company_logo,
  subscription_plan_name,
  image,
  advertID,
  make,
  setRefresh,
  category,
  model,
  year,
  user,
  advert_package,
}) => {
  console.log('advert', subscription_plan_name);
  const { selectedCategory } = useContext(AuthContext);
  const [countries, setCountries] = useState([]);

  const { city, country, user_name, image_field, main_picture } = Object(user);
  console.log('Log USer', user, title);
  console.log('main_picture:', main_picture);
  // const { user } = Object(advert);
  console.log(city, country, user);
  const initialValues = {
    advert: id,
  };
  useEffect(() => {
    GetCountries().then(result => {
      setCountries(result);
    });
  }, []);

  function getCountry(countryName) {
    const country = countries.find(country => country?.id == countryName);
    return country;
  }

  // console.log('user:', user);
  // console.log('City:', cities);
  // console.log('Country:', country);
  // console.log('Country Name:', getCountry(country)?.name);

  return (
    <Link
      to={`/listings/${category?.slug}/${make?.name}-${model?.name}-${year}/${id}`}
      onClick={() => setRefresh(prev => !prev)}
    >
      {isNews ? (
        <div>
          <img src={thumbnail} className='w-full' />
          <p className='text-[#8891B2] text-sm mt-2'>{newsDate}</p>
          <p className='text-[#11133D] font-semibold mt-2 mb-3'>{newsTitle}</p>
        </div>
      ) : (
        <div className='relative'>
          <div
            style={{
              backgroundImage: `url(${image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            className='w-full h-[200px] lg:h-[200px] overflow-hidden object-cover rounded-md'
          >
            <div className='flex justify-between items-center'>
              <div
                className={`w-[138px] h-[24px] text-nowrap py-1 px-1 ms-1 ${
                  subscription_plan_name === 'Broker plus' ||
                  subscription_plan_name === 'Dealer plus'
                    ? 'block'
                    : 'hidden'
                }`}
              >
                <p className='bg-[#FFFFFF] flex text-[12px] rounded-[4px] py-1 font-medium'>
                  <img src='/verified.svg' alt='verified' className='mx-1' />{' '}
                  {subscription_plan_name === 'Broker plus'
                    ? ' Approved Broker'
                    : subscription_plan_name === 'Dealer plus'
                    ? 'Approved Dealer'
                    : ''}
                </p>
              </div>
              <div></div>
              <div className='text-end'>
                <button
                  className='bg-[#FFB800] py-2 px-3 w-[94px] text-[#FFFFFF] text-[12px] font-semibold '
                  style={{ borderRadius: '0px 0px 0px 12px' }}
                >
                  £{Number(price).toFixed(0)}
                </button>
              </div>
            </div>
          </div>

          <div
            className='bg-[#FFFFFF] rounded-lg h-[80px] w-[90%] mx-auto -mt-8 lg:-mt-12 px-3 shadow-md'
            style={{ border: '1px solid #E0DEEE' }}
          >
            <div className='text-center'>
              <p className='font-semibold text[-10px]  text-[#11133D]'>
                {title && title?.length > 15
                  ? `${title.slice(0, 15)}
                ...`
                  : title}
              </p>
            </div>
            <div className='flex justify-between items-center mt-2'>
              <div className='w-[35px] h-[35px]'>
                {user?.seller_type !== 'private seller' ? (
                  <img
                    src={image_field || main_picture || userProfile}
                    className='border-[1px] max-w-[100px] w-full h-full object-cover bg-white rounded-lg'
                  />
                ) : (
                  <FontAwesomeIcon
                    icon={faUser}
                    size='lg'
                    color='lightblue'
                    className='mt-2'
                  />
                )}
              </div>
              <div className='flex items-center'>
                <img src='/location_on.svg' alt='location' className='mr-1' />
                <p className='text-ellipsis overflow-hidden whitespace-nowrap'>
                  {city?.length > 10
                    ? `${city.split(' ')[0]} ${city.split(' ').pop()}`
                    : city}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {isNews ? (
        <Link
          className='text-[#0D1A8B] flex items-center gap-4 font-semibold'
          to='/news'
        >
          Read More <FaArrowRight />
        </Link>
      ) : (
        ''
      )}
    </Link>
  );
};

export default SpotLightListings;
