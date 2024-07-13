// import axios from 'axios';
// import React, { useContext, useEffect, useState } from 'react';
// import { FaChevronDown } from 'react-icons/fa';
// import { useLocation } from 'react-router-dom';
// import { SERVER_BASE_URL } from '../..';
// import { AuthContext } from '../../Context/AuthContext';
// import BuyerLayout from '../../components/BuyerLayout/BuyerLayout';
// import CustomDropdownMenu from '../../components/CustomDropdownMenu';
// import ListingItem from '../../components/ListingItem/ListingItem';
// import SearchFilter from '../../components/ListingItem/SearchFilter';
// import SortingOptionsMenu from '../../components/SortingOptionsMenu';
// import CategoryList from '../../components/categoryList/CategoryList.js';
// import LoadingWrapper from '../../utils/LoadingWrapper';
// import {
//   handleSortByDate,
//   handleSortByPrice,
// } from '../../utils/SortingFunctions';

// const ListPage = () => {
//   const { categories, currencyRates, user } = useContext(AuthContext);
//   const { currency } = user || {};

//   let location = useLocation();
//   // const location = useLocation();
//   const queryParams = new URLSearchParams(location.search);
//   console.log("Query Parameters on List Page:",location);

//   // Log query parameters
//   console.log('Query Parameters on List Page:', queryParams.toString());

//   const category = queryParams.get('make') || '';
//   const make = queryParams.get('make') || '';
//   const model = queryParams.get('model') || '';
//   const type = queryParams.get('type') || '';
//   const condition = queryParams.get('condition') || '';
//   const year = queryParams.get('year') || '';
//   const price_from = queryParams.get('price_from') || '';
//   const price_to = queryParams.get('price_to') || '';
//   console.log(
//     'All Values',
//     category,
//     make,
//     model,
//     type,
//     condition,
//     year,
//     price_from,
//     price_to
//   );

//   const [searchedListings, setSearchedListings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [priceFromState, setPriceFromState] = useState(price_from);
//   const [priceToState, setPriceToState] = useState(price_to);
//   const [makeState, setMakeState] = useState(make);
//   const [modelState, setModelState] = useState(model);
//   const [typeState, setTypeState] = useState(type);

//   useEffect(() => {
//     console.log('Query Parameters:', {
//       category,
//       make,
//       model,
//       type,
//       condition,
//       year,
//       price_from,
//       price_to,
//     });
//     const fetchListings = async () => {
//       try {
//         let price_from_conv = Number(
//           Number(priceFromState) / currencyRates[currency?.currency_code] ||
//             priceFromState
//         ).toFixed(2);
//         let price_to_conv = Number(
//           Number(priceToState) / currencyRates[currency?.currency_code] ||
//             priceToState
//         ).toFixed(2);

//         console.log('price_to_conv', price_to_conv, price_from_conv);
//         let url = `${SERVER_BASE_URL}?`;
//         if (category) url += `category=${category}/`;
//         if (makeState) url += `make=${makeState}/`;
//         if (modelState) url += `model=${modelState}/`;
//         if (typeState) url += `type=${typeState}/`;
//         if (condition) url += `condition=${condition}/`;
//         if (year) url += `year=${year}/`;
//         if (price_from_conv) url += `price_from=${price_from_conv}/`;
//         if (price_to_conv) url += `price_to=${price_to_conv}/`;

//         if (url.endsWith('&')) {
//           url = url.slice(0, -1);
//         }
//         console.log('finalUrl', url);
//         const { data } = await axios.get(url);
//         setSearchedListings(data.data);
//         console.log('SearchFilter22', data);
//         setLoading(false);
//       } catch (error) {
//         console.log(error);
//         setLoading(true);
//       }
//     };
//     fetchListings();
//   }, []);

//   useEffect(() => {
//     // Update state variables
//     setPriceFromState(price_from);
//     setPriceToState(price_to);
//     setMakeState(make);
//     setModelState(model);
//     setTypeState(type);

//     // Log the data
//     console.log('locationsearch', price_from, price_to, make, model, type);
//   }, []);

//   const [categoryName, setCategoryName] = useState('');
//   const [sortType, setSortType] = useState('Sort By');

//   console.log('SearchFilter', searchedListings);
//   return (
//     <BuyerLayout>
//       <div className='category-menu overflow-x-auto block my-5'>
//         <CategoryList
//           className='flex flex-nowrap extraSm:hidden lg:flex overflow-x-scroll justify-between lg:w-full min-h-[88px] smallLg:gap-0 gap-4 bg-white 2xl:px-24 px-2 mt-3 smallLg:w-auto w-[900px]'
//           activeCategory='md:w-[90px] md:h-[90px] w-[70px] h-[70px] bg-[#0D1A8B] border rounded-full flex justify-center items-center'
//           unActiveCategory='md:w-[70px] md:h-[70px] w/[60px] h/[60px] bg-[#E0DEEE] border rounded-full flex justify-center items-center'
//           onCategoryChange={category => {
//             console.log(category);
//           }}
//           onCategoryClick={() => {}}
//           categories={categories}
//         />
//       </div>
//       <div className='2xl:px-24 sm:px-10 px-4'>
//         <SearchFilter
//           setCategoryName={setCategoryName}
//           setSearchedListings={setSearchedListings}
//           setLoading={setLoading}
//         />

//         <div className='flex items-center justify-between mb-8'>
//           <p className='md:text-2xl text-xl text-[#11133D] font-semibold capitalize'>
//             {/* {selectedCategory?.name || "All"} For Sale */}
//             {`${categoryName || 'All'} For Sale`}
//           </p>

//           <div className='relative inline-block mr-1'>
//             <CustomDropdownMenu
//               buttonToOpenMenu={
//                 <>
//                   <button
//                     className='border-2 hover:bg-[#8891B2] hover:text-white hover:border-[#8891B2] text-sm border-[#C8C8C8] rounded-lg flex items-center gap-4 md:py-3 px-3 py-2 text-[#8891B2]'
//                     name='sortLists'
//                   >
//                     {sortType}

//                     <FaChevronDown size={12} />
//                   </button>
//                 </>
//               }
//               children={
//                 <SortingOptionsMenu
//                   handleSortByDate={handleSortByDate}
//                   handleSortByPrice={handleSortByPrice}
//                   items={searchedListings}
//                   setItems={setSearchedListings}
//                   setSortType={setSortType}
//                 />
//               }
//             />
//           </div>
//         </div>

//         <div className='min-h-[50vh]'>
//           <LoadingWrapper
//             loading={loading}
//             className='top-1/4 xl:-translate-x-0 -translate-x-1/2'
//           >
//             {searchedListings.length === 0 ? (
//               <div>No Listing Found</div>
//             ) : (
//               searchedListings?.map((listing, index) => {
//                 return <ListingItem key={index} itemData={listing} />;
//               })
//             )}
//           </LoadingWrapper>
//         </div>
//       </div>
//       <br />
//       <br />
//       <br />
//     </BuyerLayout>
//   );
// };

// export default ListPage;

// ListPage.jsimport axios from 'axios';
import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import { useLocation, useNavigate } from 'react-router-dom';
import { SERVER_BASE_URL } from '../..';
import { AuthContext } from '../../Context/AuthContext';
import BuyerLayout from '../../components/BuyerLayout/BuyerLayout';
import CustomDropdownMenu from '../../components/CustomDropdownMenu';
import ListingItem from '../../components/ListingItem/ListingItem';
import SearchFilter from '../../components/ListingItem/SearchFilter';
import SortingOptionsMenu from '../../components/SortingOptionsMenu';
import CategoryList from '../../components/categoryList/CategoryList.js';
import LoadingWrapper from '../../utils/LoadingWrapper';
import {
  handleSortByDate,
  handleSortByPrice,
} from '../../utils/SortingFunctions';

const ListPage = () => {
  const [categoryName, setCategoryName] = useState('');
  const { categories, currencyRates, user } = useContext(AuthContext);
  const { currency } = user || {};
  const countryCode =
    JSON.parse(localStorage.getItem('selectedCountry'))?.countryCode || 'GB';
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);

  const [searchedListings, setSearchedListings] = useState(() => {
    '';
    //   const savedListings = localStorage.getItem('searchedListings');
    //   return savedListings ? JSON.parse(savedListings) : [];
  });

  console.log('HeloDoubleDatas', location.search);
  console.log('HeloDoubleDatas', searchedListings);

  const [loading, setLoading] = useState(true);
  const [sortType, setSortType] = useState('Sort By');
  const [queryState, setQueryState] = useState(() => {
    // const savedQueryState = localStorage.getItem('queryState');
    // if (savedQueryState) {
    //   return JSON.parse(savedQueryState);
    // }
    return {
      category: queryParams.get('category') || '',
      price_from: queryParams.get('price_from') || '',
      price_to: queryParams.get('price_to') || '',
      make: queryParams.get('make') || '',
      model: queryParams.get('model') || '',
      type: queryParams.get('type') || '',
    };
  });

  console.log('HeloDoubleDatas', queryState);

  const fetchListings = async () => {
    try {
      const price_from_conv = Number(
        Number(queryState.price_from) /
          currencyRates[currency?.currency_code] || queryState.price_from
      ).toFixed(2);
      const price_to_conv = Number(
        Number(queryState.price_to) / currencyRates[currency?.currency_code] ||
          queryState.price_to
      ).toFixed(2);

      let url = `${SERVER_BASE_URL}?`;
      ['category', 'make', 'model', 'type', 'condition', 'year'].forEach(
        param => {
          const value = queryParams.get(param);
          if (value) url += `${param}=${value}&`;
        }
      );
      if (price_from_conv) url += `price_from=${price_from_conv}&`;
      if (price_to_conv) url += `price_to=${price_to_conv}&`;

      url += `country=${countryCode.toLowerCase()}`;

      if (url.endsWith('&')) {
        url = url.slice(0, -1);
      }

      const { data } = await axios.get(url);
      setSearchedListings(data.data);
      localStorage.setItem('searchedListings', JSON.stringify(data.data));
      localStorage.setItem('queryState', JSON.stringify(queryState));

      console.log('HeloDoubleDatas', data.data);
      console.log('HeloDoubleDatas', queryState);

      setLoading(false);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    const savedQueryState = localStorage.getItem('queryState');
    console.log('HeloDoubleDatas', savedQueryState);

    const hasQueryParams = Array.from(queryParams)?.length > 0;

    if (hasQueryParams) {
      const updatedQueryState = {
        category: queryParams.get('category') || queryState.category,
        price_from: queryParams.get('price_from') || queryState.price_from,
        price_to: queryParams.get('price_to') || queryState.price_to,
        make: queryParams.get('make') || queryState.make,
        model: queryParams.get('model') || queryState.model,
        type: queryParams.get('type') || queryState.type,
      };
      setQueryState(updatedQueryState);

      console.log('HeloDoubleDatas', updatedQueryState);

      fetchListings();
    } else if (savedQueryState) {
      setQueryState(JSON.parse(savedQueryState));
      const savedListings = localStorage.getItem('searchedListings');
      console.log('HeloDoubleDatas', savedListings);

      if (savedListings) {
        setSearchedListings(JSON.parse(savedListings));
        setLoading(false);
      }
    } else {
      fetchListings();
    }
  }, []); // Ensure fetchListings is called when URL parameters change

  return (
    <BuyerLayout>
      <div className='category-menu overflow-x-auto block my-5'>
        <CategoryList
          className='flex flex-nowrap extraSm:hidden lg:flex overflow-x-scroll justify-between lg:w-full min-h-[88px] smallLg:gap-0 gap-4 bg-white 2xl:px-24 px-2 mt-3 smallLg:w-auto w-[900px]'
          activeCategory='md:w-[90px] md:h-[90px] w-[70px] h-[70px] bg-[#0D1A8B] border rounded-full flex justify-center items-center'
          unActiveCategory='md:w-[90px] md:h-[90px] w-[70px] h-[70px] bg-[#E0DEEE] border rounded-full flex justify-center items-center'
          onCategoryChange={category => {
            console.log(category);
            setCategoryName(category);
            queryParams.set('category', category);
            navigate({
              pathname: location.pathname,
              search: queryParams.toString(),
            });
          }}
          onCategoryClick={() => {}}
          categories={categories}
        />
      </div>
      <div className='2xl:px-24 sm:px-10 px-4'>
        <SearchFilter
          setCategoryName={setCategoryName}
          setSearchedListings={setSearchedListings}
          setLoading={setLoading}
          queryState={queryState}
        />

        <div className='flex items-center justify-between mb-8'>
          <p className='md:text-2xl text-xl text-[#11133D] font-semibold capitalize'>
            {`${categoryName || 'All'} For Sale`}
          </p>

          <div className='relative inline-block mr-1'>
            <CustomDropdownMenu
              buttonToOpenMenu={
                <>
                  <button
                    className='border-2 hover:bg-[#8891B2] hover:text-white hover:border-[#8891B2] text-sm border-[#C8C8C8] rounded-lg flex items-center gap-4 md:py-3 px-3 py-2 text-[#8891B2]'
                    name='sortLists'
                  >
                    {sortType}
                    <FaChevronDown size={12} />
                  </button>
                </>
              }
              children={
                <SortingOptionsMenu
                  handleSortByDate={handleSortByDate}
                  handleSortByPrice={handleSortByPrice}
                  items={searchedListings}
                  setItems={setSearchedListings}
                  setSortType={setSortType}
                />
              }
            />
          </div>
        </div>

        <div className='min-h-[50vh]'>
          <LoadingWrapper
            loading={loading}
            className='top-1/4 xl:-translate-x-0 -translate-x-1/2'
          >
            {searchedListings?.length === 0 ? (
              <div>No Listing Found</div>
            ) : (
              searchedListings?.map((listing, index) => (
                <ListingItem key={index} itemData={listing} />
              ))
            )}
          </LoadingWrapper>
        </div>
      </div>
      <br />
      <br />
      <br />
    </BuyerLayout>
  );
};

export default ListPage;
