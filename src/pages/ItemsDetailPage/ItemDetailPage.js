import React, { useContext, useEffect, useState } from 'react';
import {
  FaArrowLeft,
  FaClipboardList,
  FaSearch,
  FaVideo,
} from 'react-icons/fa';
import { Link, useNavigate } from 'react-router-dom';
import BuyerLayout from '../../components/BuyerLayout/BuyerLayout';

import Tabs from '../../components/Tabs';
import ItemOverview from './ItemOverview';
import ItemVideos from './ItemVideos';
import Specifications from './Specifications';
import SwiperSlider from './SwiperSlider';

import axios from 'axios';
import { GiSailboat } from 'react-icons/gi';
import { Tooltip } from 'react-tooltip';
import { SERVER_BASE_URL } from '../..';
import { AuthContext } from '../../Context/AuthContext';
import { noTrailer } from '../../assets';
import HomeHeading from '../../components/HomeHeading';
import SpotLightListings from '../../components/SpotLightListings/SpotLightListings';
import LoadingWrapper from '../../utils/LoadingWrapper';
import { getOneAdvert } from '../../utils/fetch/fetchData';
import MakeOfferSection from './MakeOfferSection';
import OfferSectionHeader from './OfferSectionHeader';

const ItemDetailPage = () => {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState('itemOverview');
  const [advert, setAdvert] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(false);
  const [similarListings, setSimilarListings] = useState([]);

  const { country } = useContext(AuthContext);
  console.log('country', country);

  const pathArray = window.location.pathname.split('/');
  const id = pathArray[pathArray.length - 1];

  useEffect(() => {
    getOneAdvert(setAdvert, id, 'advert-details', setLoading);
    setLoading(true);
  }, [refresh]);

  const { category, condition, price_type, make, model, year } = Object(advert);
  console.log('Advert', Object.advert);
  if (!advert) {
    navigate(`/${country?.toLowerCase()}/list`);
  }

  const fetchSimilarListings = async () => {
    try {
      const { data } = await axios.get(
        `${SERVER_BASE_URL}?category=${category?.id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
        }
      );
      setSimilarListings(data.data);
      console.log('Data', data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchSimilarListings();
  }, [category]);

  const sliceListings = similarListings?.slice(0, 4);
  console.log('SimilarListings', similarListings);

  const tabs = [
    {
      id: 'itemOverview',
      label: (
        <div className='flex items-center gap-1 justify-center'>
          <FaClipboardList size={19} /> Overview
        </div>
      ),
    },
    {
      id: 'specifications',
      label: (
        <div className='flex items-center gap-1 justify-center'>
          <FaSearch size={19} /> Specifications
        </div>
      ),
    },
    {
      id: 'itemVideos',
      label: (
        <div className='flex items-center gap-1 justify-center'>
          <FaVideo size={19} /> Videos
        </div>
      ),
    },
  ];
  const handleTabClick = tab => {
    setSelectedTab(tab);
  };
  console.log('New Data', advert);
  // console.log('listing', similarListings);
  return (
    <LoadingWrapper
      loading={loading}
      className='xl:-translate-x-0 -translate-x-1/2'
    >
      <BuyerLayout showCategoryList={false}>
        <div className='2xl:px-24 sm:px-10 px-4 '>
          <Link
            to='/list'
            className='text-[#696E9D] text-sm flex gap-3 items-center mt-4'
          >
            <FaArrowLeft /> Back
          </Link>
          <div className='flex items-center justify-between mt-5'>
            {/* <div className="flex items-center gap-4">
              <FaHeart
                color="#696E9D"
                size={20}
                data-tooltip-id="my-tooltip-3"
              />
              <FaShare
                color="#696E9D"
                size={20}
                data-tooltip-id="my-tooltip-4"
              />
            </div> */}
          </div>
          <Tooltip
            id='my-tooltip-3'
            place='bottom'
            content='Add To Favourites'
          />
          <Tooltip id='my-tooltip-4' place='bottom' content='Share Now' />
          {/* <p className='text-sm font-semibold text-[#696E9D] mt-3'>
            {condition?.name}
          </p> */}
          <SwiperSlider advert={advert} />

          <div className='w-[95%]  flex justify-between items-center'>
            <div>
              <p className='text-lg -mt-5 md:-mt-0 md:text-2xl font-semibold text-[#11133D]'>
                {advert.title}
              </p>{' '}
              <p className='text-xs md:block hidden  -me-8 md:-me-0 font-semibold text-[#696E9D]'>
                {advert.sub_title}
              </p>
            </div>
            <div className='flex flex-col justify-start xl:hidden items-start'>
              <p className='text-[#11133D] flex font-semibold sm:text-4xl text-2xl'>
                {advert?.currency?.symbol}
                {advert?.price}
                <span className='top-0 -right-12 md:-right-0'>
                  {advert?.trailers == 'yes' ? (
                    <GiSailboat color='#1CBF73' size={35} />
                  ) : advert?.trailers == 'no' ? (
                    <img src={noTrailer} className='w-10' />
                  ) : (
                    <GiSailboat color='#FFB800' size={35} />
                  )}
                </span>
              </p>
              <p className='text-[#696E9D] -mt-2 md:-mt-0 text-sm'>
                {advert?.tax?.value
                  ? `Tax: ${advert.tax.value}%`
                  : 'Non Taxable'}
              </p>
            </div>
          </div>
          <div className='w-11/12 text-start '>
            {' '}
            <p className='text-xs md:hidden block -mt-5 md:-mt-0 -me-8 md:-me-0 font-semibold text-[#696E9D]'>
              {advert.sub_title}
            </p>
          </div>
          {price_type == '1' ? (
            <div className='sm:hidden block'>
              <OfferSectionHeader advert={advert} />
            </div>
          ) : (
            ''
          )}
          <div className='flex xl:flex-row flex-col gap-2 md:gap-6 mt-8 items-start '>
            <div
              className={`${
                price_type == 'enterInfo' ? 'xl:w-8/12' : 'w-full'
              }  w-full overflow-x-hidden`}
            >
              <div className='sm:overflow-x-hidden overflow-x-scroll tabs-div'>
                <Tabs
                  tabs={tabs}
                  selectedTab={selectedTab}
                  handleTabClick={handleTabClick}
                  className='sm:text-base text-sm sm:w-full'
                />
              </div>
              <div className='tab-content xl:px-6 py-10'>
                {selectedTab === 'itemOverview' && (
                  <ItemOverview advert={advert} />
                )}
                {selectedTab === 'specifications' && (
                  <Specifications advert={advert} />
                )}
                {selectedTab === 'itemVideos' && <ItemVideos advert={advert} />}
              </div>
            </div>
            {price_type == 'enterInfo' ? (
              <MakeOfferSection advert={advert} />
            ) : (
              ''
            )}
          </div>
          <div className='mt-28 mb-10'>
            <HomeHeading heading='More Like This' />
            <div className=' mt-5 grid lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-10 '>
              {sliceListings?.length == 0 ? (
                <p>No Related Listings Found</p>
              ) : (
                sliceListings?.map(
                  ({
                    id,
                    title,
                    price,
                    user,
                    category_id,
                    images,
                    advert_package_id,
                    advert_package,
                    company_logo,
                    country,
                  }) => (
                    <SpotLightListings
                      advert={advert}
                      user={user}
                      make={make}
                      model={model}
                      category={category}
                      year={year}
                      key={id}
                      id={id}
                      title={title}
                      category_id={category_id}
                      price={price}
                      image={images[0]?.image}
                      company_logo={company_logo}
                      country={country}
                      advertID={
                        +advert_package_id > 4
                          ? +advert_package_id - 4
                          : +advert_package_id - 1
                      }
                      advert_package={advert_package}
                      setRefresh={setRefresh}
                    />
                  )
                )
              )}
            </div>
          </div>
        </div>
      </BuyerLayout>
    </LoadingWrapper>
  );
};

export default ItemDetailPage;
