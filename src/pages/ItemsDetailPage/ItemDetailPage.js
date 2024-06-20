import React, { useContext, useEffect, useState } from 'react';
import {
  FaArrowLeft,
  FaClipboardList,
  FaSearch,
  FaVideo,
} from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router-dom';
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
const optionsData = {
  category: {
    copyright: 'Copyright and trademark',
    listing: 'Listing practices',
    priceGouging: 'Price gouging',
    restrictedItems: 'Prohibited and restricted items',
  },
  reason: {
    copyright: [
      {
        value: 'intellectual-property',
        label: 'eBay item infringes on intellectual property rights',
      },
      { value: 'trademark-violation', label: 'Trademark violation' },
    ],
    listing: [
      { value: 'misleading-listing', label: 'Misleading listing' },
      { value: 'false-information', label: 'False information' },
    ],
    priceGouging: [
      { value: 'unfair-pricing', label: 'Unfair pricing' },
      { value: 'price-manipulation', label: 'Price manipulation' },
    ],
    restrictedItems: [
      { value: 'prohibited-items', label: 'Prohibited items' },
      { value: 'restricted-items', label: 'Restricted items' },
    ],
  },
  detailedReason: {
    'intellectual-property': [
      { value: 'patent-issue', label: 'Patent issue' },
      { value: 'copyright-issue', label: 'Copyright issue' },
    ],
    'trademark-violation': [
      { value: 'brand-infringement', label: 'Brand infringement' },
    ],
    'misleading-listing': [
      { value: 'false-description', label: 'False description' },
      { value: 'hidden-details', label: 'Hidden details' },
    ],
    'false-information': [
      { value: 'incorrect-specs', label: 'Incorrect specifications' },
    ],
    'unfair-pricing': [{ value: 'price-hike', label: 'Price hike' }],
    'price-manipulation': [
      { value: 'market-manipulation', label: 'Market manipulation' },
    ],
    'prohibited-items': [{ value: 'illegal-items', label: 'Illegal items' }],
    'restricted-items': [
      { value: 'hazardous-materials', label: 'Hazardous materials' },
    ],
  },
};
const ItemDetailPage = () => {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState('itemOverview');
  const [advert, setAdvert] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refresh, setRefresh] = useState(false);
  const [similarListings, setSimilarListings] = useState([]);
  const { country } = useContext(AuthContext);
  console.log('countryadvert', country);

  const pathArray = window.location.pathname.split('/');
  const id = pathArray[pathArray.length - 1];
  console.log('Path array:', pathArray); // Check the structure of pathArray

  console.log('FirstadvertNewData', advert);
  useEffect(() => {
    console.log('Current id:', id); // Console log the current id

    getOneAdvert(setAdvert, id, 'advert-details', setLoading);
    setLoading(true);
  }, [refresh]);

  const { category, condition, price_type, make, model, year } = Object(advert);
  console.log('ListingAdvert', Object.advert);
  if (!advert) {
    navigate(`/${country?.toLowerCase()}/list`);
  }
  console.log('toLowerCasecountryadvert', country);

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
  console.log('advertNewData', advert);
  // console.log('listing', similarListings);
  // const [ishandleReport, setIsConfirmed] = useState(false);

  // const handleReport = () => {
  //   // Set the state to true to show the paragraph
  //   setIsConfirmed(true);
  // };
  const [showModal, setShowModal] = React.useState(false);
  const [searchedListings, setSearchedListings] = useState([]);
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const type = queryParams.get('type');

  useEffect(() => {
    const searchedListing = async () => {
      try {
        let url = `${SERVER_BASE_URL}?`;
        if (category) url += `category=${category}&`;
        if (make) url += `make=${make}&`;
        if (model) url += `model=${model}&`;
        if (type) url += `type=${type}&`;
        if (condition) url += `condition=${condition}&`;
        if (year) url += `year=${year}&`;

        if (url.endsWith('&')) {
          url = url.slice(0, -1);
        }

        const { data } = await axios.get(url);
        setSearchedListings(data.data);
        console.log('SearchFilter22', data);
        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(true);
      }
    };
    searchedListing();
  }, []);

  const [reportCategory, setReportCategory] = useState('');
  const [reportReason, setReportReason] = useState('');
  const [detailedReason, setDetailedReason] = useState('');

  const handleCategoryChange = e => {
    setReportCategory(e.target.value);
    setReportReason('');
    setDetailedReason('');
  };

  const handleReasonChange = e => {
    setReportReason(e.target.value);
    setDetailedReason('');
  };

  const handleDetailedReasonChange = e => {
    setDetailedReason(e.target.value);
  };
  return (
    <LoadingWrapper
      loading={loading}
      className='xl:-translate-x-0 -translate-x-1/2'
    >
      <BuyerLayout showCategoryList={false}>
        {/* {!ishandleReport && ( */}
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
          <button
            className='bg-[#0d1a8b]  text-white active:bg-[#8389c2]  font-bold uppercase text-sm px-6 py-3 rounded shadow hover:shadow-lg outline-none focus:outline-none mr-1 mb-1 ease-linear transition-all duration-150'
            type='button'
            onClick={() => setShowModal(true)}
          >
            Add Report
          </button>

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
        <>
          {showModal ? (
            <>
              <div className='justify-center items-center flex my-10 overflow-x-hidden overflow-y-auto fixed inset-0 z-50 outline-none focus:outline-none'>
                <div className='relative w-full my-10 mx-auto max-w-3xl md:max-w-lg'>
                  <br />
                  <div className='bg-white rounded-lg shadow-lg overflow-hidden'>
                    {/* Modal Header */}

                    {/* Modal Body */}
                    <br />
                    <div className='p-4 mt-56'>
                      <div>
                        {/* {searchedListings.length == 0 ? (
                          <div>No Listing Found</div>
                        ) : (
                          searchedListings?.map((listing, index) => {
                            return (
                              <ListingItem key={index} itemData={listing} />
                            );
                          })
                        )} */}
                      </div>

                      <div className='mt-6'>
                        {/* <form>
                          <div className='mb-4'>
                            <label
                              htmlFor='report-category'
                              className='block text-gray-700 mb-2'
                            >
                              Report category
                            </label>
                            <select
                              id='report-category'
                              name='report-category'
                              className='w-full border border-gray-300 rounded-md p-2'
                            >
                              <option value='copyright'>
                                Copyright and trademark
                              </option>
                              <option value='listing'>Listing practices</option>
                              <option value='price-gouging'>
                                Price gouging
                              </option>
                              <option value='restricted-items'>
                                Prohibited and restricted items
                              </option>
                            </select>
                          </div>
                          <div className='mb-4'>
                            <label
                              htmlFor='report-reason'
                              className='block text-gray-700 mb-2'
                            >
                              Reason for report
                            </label>
                            <select
                              id='report-reason'
                              name='report-reason'
                              className='w-full border border-gray-300 rounded-md p-2'
                            >
                              <option value='intellectual-property'>
                                eBay item infringes on intellectual property
                                rights
                              </option>
                            </select>
                          </div>{' '}
                          <div className='mb-4'>
                            <label
                              htmlFor='report-reason'
                              className='block text-gray-700 mb-2'
                            >
                              Detailed Reason
                            </label>
                            <select
                              id='report-reason'
                              name='report-reason'
                              className='w-full border border-gray-300 rounded-md p-2'
                            >
                              <option value='intellectual-property'>
                                Select From A Detailed Reporting Reason
                              </option>
                            </select>
                          </div>
                          <button
                            type='submit'
                            className='w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600'
                          >
                            Continue
                          </button>
                        </form> */}
                        <form>
                          <div className='mb-4'>
                            <label
                              htmlFor='report-category'
                              className='block text-gray-700 mb-2'
                            >
                              Report category
                            </label>
                            <select
                              id='report-category'
                              name='report-category'
                              className='w-full border border-gray-300 rounded-md p-2'
                              value={reportCategory}
                              onChange={handleCategoryChange}
                            >
                              <option value=''>Select a category</option>
                              {Object.entries(optionsData.category).map(
                                ([key, label]) => (
                                  <option key={key} value={key}>
                                    {label}
                                  </option>
                                )
                              )}
                            </select>
                          </div>
                          <div className='mb-4'>
                            <label
                              htmlFor='report-reason'
                              className='block text-gray-700 mb-2'
                            >
                              Reason for report
                            </label>
                            <select
                              id='report-reason'
                              name='report-reason'
                              className='w-full border border-gray-300 rounded-md p-2'
                              value={reportReason}
                              onChange={handleReasonChange}
                              disabled={!reportCategory}
                            >
                              <option value=''>Select a reason</option>
                              {reportCategory &&
                                optionsData.reason[reportCategory].map(
                                  option => (
                                    <option
                                      key={option.value}
                                      value={option.value}
                                    >
                                      {option.label}
                                    </option>
                                  )
                                )}
                            </select>
                          </div>
                          <div className='mb-4'>
                            <label
                              htmlFor='detailed-reason'
                              className='block text-gray-700 mb-2'
                            >
                              Detailed Reason
                            </label>
                            <select
                              id='detailed-reason'
                              name='detailed-reason'
                              className='w-full border border-gray-300 rounded-md p-2'
                              value={detailedReason}
                              onChange={handleDetailedReasonChange}
                              disabled={!reportReason}
                            >
                              <option value=''>Select a detailed reason</option>
                              {reportReason &&
                                optionsData.detailedReason[reportReason].map(
                                  option => (
                                    <option
                                      key={option.value}
                                      value={option.value}
                                    >
                                      {option.label}
                                    </option>
                                  )
                                )}
                            </select>
                          </div>
                          <button
                            type='submit'
                            className='w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600'
                          >
                            Continue
                          </button>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Background overlay */}
              <div className='opacity-25 fixed inset-0 z-40 bg-black'></div>
            </>
          ) : null}
        </>
      </BuyerLayout>
    </LoadingWrapper>
  );
};

export default ItemDetailPage;
