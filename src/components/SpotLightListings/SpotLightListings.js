import { faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useContext } from 'react';
import { FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../Context/AuthContext';
const SpotLightListings = ({
  id,
  title,
  price,
  isFeatured,
  isNews,
  newsTitle,
  newsDate,
  thumbnail,
  category_id,
  country,
  company_logo,
  image,
  advertID,
  make,
  setRefresh,
  category,
  model,
  year,
  advert_package,
}) => {
  const { selectedCategory } = useContext(AuthContext);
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
        // <div>
        //   <div className="relative w-full ">
        //     <img
        //       src={image}
        //       className="w-full lg:max-h-[250px] lg:min-h-[250px] object-cover max-h-[250px] min-h-[250px] rounded-md"
        //     />
        //     {/* <FaHeart className="absolute right-4 top-4" size={20} /> */}
        //     {advert_package?.name?.toLowerCase() == "featured" ? (
        //       <img src={featuredImage} className="absolute w-24 top-3" />
        //     ) : (
        //       ""
        //     )}
        //   </div>
        //   <p className="text-[#8891B2] text-sm mt-2">
        //     {categoriesList[category_id]}
        //   </p>
        //   <p className="text-[#11133D] font-semibold">{title}</p>
        //   <p className="text-[#0D1A8B] mt-2 font-semibold">
        //     £{Number(price).toFixed(0)}
        //   </p>
        // </div>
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
              <div className='w-[138px] h-[24px] text-nowrap py-1 px-1 ms-1'>
                <p className='bg-[#FFFFFF] flex text-[12px] rounded-[4px] py-1 font-medium'>
                  <img src='/verified.svg' alt='verified' className='mx-1' />{' '}
                  Approved Broker
                </p>
              </div>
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
            className='bg-[#FFFFFF] rounded-lg h-[83px] w-[90%] mx-auto -mt-8 lg:-mt-12 px-3 shadow-md'
            style={{ border: '1px solid #E0DEEE' }}
          >
            <div className='text-center'>
              <p className='font-semibold text-lg text-[#11133D]'>{title}</p>
            </div>
            <div className='flex justify-between items-center mt-2'>
              <div className='w-[36px] h-[36px]'>
                {/* <img
                  // src='/Marine_trader_Spotcard.svg'
                  src='/{company_logo}'
                  alt='Marine trader Spotcard'
                /> */}
                {company_logo ? (
                  <img
                    src={company_logo}
                    className='border-[1px] max-w-[100px] w-full h-full object-cover bg-white rounded-lg'
                  />
                ) : (
                  <FontAwesomeIcon icon={faUser} size='lg' color='lightblue' />
                )}
              </div>
              <div className='flex items-center'>
                <img src='/location_on.svg' alt='location' className='mr-1' />
                <p className='text-sm text-[#0D1A8B] '>{country}</p>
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
