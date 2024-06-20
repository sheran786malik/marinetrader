import React, { useEffect, useState } from 'react';
import BuyerLayout from '../../components/BuyerLayout/BuyerLayout';
import LoadingWrapper from '../../utils/LoadingWrapper';
import { getOneAdvert } from '../../utils/fetch/fetchData';

const AddReport = () => {
  const [loading, setLoading] = useState(true);
  const [advert, setAdvert] = useState(null);
  const [refresh, setRefresh] = useState(false);

  const pathArray = window.location.pathname.split('/');
  const id = pathArray[pathArray.length - 1];

  useEffect(() => {
    const pathArray = window.location.pathname.split('/');
    console.log('Path array:', pathArray); // Check the structure of pathArray
    const id = pathArray[pathArray.length - 1];
    console.log('Current id:', id); // Log the current id extracted
    // Remaining code for fetching advert based on id
  }, []);
  

  // Ensure advert exists and has necessary properties before rendering
  if (!advert) {
    return (
      <LoadingWrapper loading={loading} className='xl:-translate-x-0 -translate-x-1/2'>
        <BuyerLayout showCategoryList={false}>
          <div className='2xl:px-24 sm:px-10 px-4'>
            <h1 className='text-right'>Loading...</h1>
          </div>
        </BuyerLayout>
      </LoadingWrapper>
    );
  }

  // Once advert data is loaded and available, render the content
  return (
    <LoadingWrapper loading={loading} className='xl:-translate-x-0 -translate-x-1/2'>
      <BuyerLayout showCategoryList={false}>
        <div className='2xl:px-24 sm:px-10 px-4'>
          <h1 className='text-right'>Hello</h1>
          <div>
            <h2>{advert.title}</h2>
            <p>{advert.sub_title}</p>
            <div>
              {advert.images.map((image, index) => (
                <img key={index} src={image.url} alt={`Image ${index}`} />
              ))}
            </div>
          </div>
        </div>
      </BuyerLayout>
    </LoadingWrapper>
  );
};

export default AddReport;
