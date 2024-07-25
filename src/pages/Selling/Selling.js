import React, { useContext, useEffect, useState } from 'react';
import { FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../Context/AuthContext';
import Heading from '../../components/Heading';
import Layout from '../../components/Layout/Layout';
import ListingTable from '../../components/Tables/ListingTable';
import CategoryList from '../../components/categoryList/CategoryList';
import { sellingHeader } from '../../utils/DummyData';
import LoadingWrapper from '../../utils/LoadingWrapper';
import {
  filterSellingByStatus,
  handleSortByDate,
  handleSortByPrice,
} from '../../utils/SortingFunctions';
import { getAdvert } from '../../utils/fetch/fetchData';
import AdSubscription from '../AdSubscription/AdSubscription';

export default function Selling() {
  const [loading, setLoading] = useState(true);
  const [hasListing, setHasListing] = useState(true);
  let [isVideoOpen, setIsVideoOpen] = useState(false);
  let [originalAdverts, setOriginalAdverts] = useState([]);
  const [filteredAdverts, setFilteredAdverts] = useState([]);
  const { categories, dispatch } = useContext(AuthContext);

  // useEffect(() => {
  //   getAdvert(setOriginalAdverts, setLoading);
  // }, []);

  useEffect(() => {
    getAdvert(adverts => {
      // Filter out completed adverts and store them in originalAdverts
      setOriginalAdverts(
        adverts.filter(advert => advert.advert_status !== 'completed')
      );
      setLoading(false);
    });
  }, []);

  const handleDelete = idToDelete => {
    setOriginalAdverts(prevAds => {
      const indexToDelete = prevAds.findIndex(
        advert => advert.id === idToDelete
      );
      if (indexToDelete !== -1) {
        return prevAds.toSpliced(indexToDelete, 1);
      }
      return prevAds;
    });
  };

  useEffect(() => {
    dispatch({
      type: 'SELECTED_CATEGORY',
      payload: null,
    });
  }, []);

  useEffect(() => {
    setFilteredAdverts(originalAdverts); // Initialize filteredAdverts with original data
  }, [originalAdverts]);

  const handleFilterByStatus = selectedStatus => {
    filterSellingByStatus(selectedStatus, originalAdverts, setFilteredAdverts);
  };

  return (
    <>
      <Layout>
        <LoadingWrapper
          loading={loading}
          className='top-0 xl:-translate-x-0 -translate-x-1/2'
        >
          <div className='flex items-center justify-between'>
            <Heading
              content={hasListing ? 'Selling' : 'Create a New Listing'}
            />
            {hasListing ? (
              ''
            ) : (
              <Link
                onClick={() => {
                  setHasListing(true);
                  dispatch({
                    type: 'SELECTED_CATEGORY',
                    payload: null,
                  });
                }}
                className=' text-[#0D1A8B] flex items-center gap-2 font-medium underline'
              >
                <FaArrowLeft size={15} />
                <span className='sm:block hidden'>Back To Listings</span>
              </Link>
            )}
          </div>
          <p className='font-semibold text-[#11133D] mt-5'>
            {hasListing ? 'Select a category to start' : ''}
          </p>
          <div className='category-menu flex flex-wrap'>
            <CategoryList
              className='grid grid-cols-3 xs:flex flex-wrap justify-center pt-5 md:justify-between md:w-full min-h-[88px] smallLg:gap-0 gap-4 bg-white sm:px-4 pl-1 mt-3 sm:mb-6 border-2 rounded-lg border-[#D9DFF5] items-center'
              // activeCategory="border-b-4 border-[#0D1A8B] py-4"
              // unActiveCategory="py-4"
              activeCategory='w-14 h-14 xs:w-[70px] xs:h-[70px] md:w-[85px] md:h-[85px] mt-2 bg-[#0D1A8B] border rounded-full flex justify-center items-center'
              unActiveCategory='w-14 h-14 xs:w-[70px] xs:h-[70px] md:w-[85px] md:h-[85px] bg-[#E0DEEE] border rounded-full flex justify-center items-center'
              onCategoryChange={category => {
                console.log("sliug",category);
                setHasListing(false);
              }}
              onCategoryClick={() => {}}
              categories={categories}
            />
          </div>
          {hasListing ? (
            <>
              {originalAdverts.length !== 0 ? (
                <div className='pb-56'>
                  <ListingTable
                    tableFor='Your Listings'
                    hasSort={true}
                    hasPadding={true}
                    isStatusSorting={'selling'}
                    sellingListing={true}
                    tableHeader={sellingHeader}
                    sellingData={filteredAdverts}
                    onDelete={handleDelete}
                    handleSortByDate={handleSortByDate}
                    handleSortByPrice={handleSortByPrice}
                    handleSortByStatus={handleFilterByStatus}
                    setItemsData={setFilteredAdverts}
                  />
                </div>
              ) : (
                <p className='flex items-center h-[50vh] justify-center text-sm md:text-lg text-center'>
                  You are currently running 0 Ads, choose a category to start
                  selling!
                </p>
              )}
            </>
          ) : (
            <div className={hasListing ? '' : 'mt-7'}>
              <AdSubscription />
            </div>
          )}
        </LoadingWrapper>
      </Layout>
    </>
  );
}
