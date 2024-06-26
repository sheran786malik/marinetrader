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
// import { handleSortByDate, handleSortByPrice } from '../../utils/SortingFunctions';

// const ListPage = () => {
//   const { categories, currencyRates, user } = useContext(AuthContext);
//   const { currency } = Object(user);

//   const location = useLocation();
//   console.log('location.search:', location.search);
//   const queryParams = new URLSearchParams(location.search);

//   const category = queryParams.get('category') || null;
//   const make = queryParams.get('make') || null;
//   const model = queryParams.get('model') || null;
//   const type = queryParams.get('type') || null;
//   const condition = queryParams.get('condition') || null;
//   const year = queryParams.get('year') || null;
//   const price_from = queryParams.get('price_from') || null;
//   const price_to = queryParams.get('price_to') || null;

//   console.log('category:', category);
//   console.log('make:', make);
//   console.log('model:', model);
//   console.log('type:', type);
//   console.log('condition:', condition);
//   console.log('year:', year);
//   console.log('price_from:', price_from);
//   console.log('price_to:', price_to);

//   const [searchedListings, setSearchedListings] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [priceFromState, setPriceFromState] = useState(price_from);
//   const [priceToState, setPriceToState] = useState(price_to);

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
//     const searchedListing = async () => {
//       try {
//         let price_from_conv = Number(
//           Number(priceFromState) / currencyRates[currency?.currency_code] ||
//             priceFromState
//         ).toFixed(2);
//         let price_to_conv = Number(
//           Number(priceToState) / currencyRates[currency?.currency_code] || priceToState
//         ).toFixed(2);

//         console.log('price_to_conv', price_to_conv, price_from_conv);
//         let url = `${SERVER_BASE_URL}?`;
//         if (category) url += `category=${category}&`;
//         if (make) url += `make=${make}&`;
//         if (model) url += `model=${model}&`;
//         if (type) url += `type=${type}&`;
//         if (condition) url += `condition=${condition}&`;
//         if (year) url += `year=${year}&`;
//         if (price_from_conv) url += `price_from=${price_from_conv}&`;
//         if (price_to_conv) url += `price_to=${price_to_conv}&`;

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
//     searchedListing();
//   }, [location.search, currencyRates, currency, priceFromState, priceToState]);

//   useEffect(() => {
//     setPriceFromState(price_from);
//     setPriceToState(price_to);
//   }, [price_from, price_to]);

//   console.log('locationsearch', location.search);
//   const [categoryName, setCategoryName] = useState('');
//   const [sortType, setSortType] = useState('Sort By');

//   console.log('SearchFilter', searchedListings);
//   return (
//     <BuyerLayout>
//       <div className='category-menu overflow-x-auto  block my-5'>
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
//           make={make}
//           model={model}
//           condition={condition}
//           type={type}
//           year={year}
//           price_to={priceToState}
//           price_from={priceFromState}
//         />

//         <div className='flex items-center justify-between mb-8'>
//           <p className='md:text-2xl text-xl text-[#11133D] font-semibold capitalize'>
//             {/* {selectedCategory?.name || "All"} For Sale */}
//             {/* {`${categoryName || 'All'} For Sale`} */}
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
import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import { useLocation } from 'react-router-dom';
import { SERVER_BASE_URL } from '../..';
import { AuthContext } from '../../Context/AuthContext';
import BuyerLayout from '../../components/BuyerLayout/BuyerLayout';
import CustomDropdownMenu from '../../components/CustomDropdownMenu';
import ListingItem from '../../components/ListingItem/ListingItem';
import SearchFilter from '../../components/ListingItem/SearchFilter';
import SortingOptionsMenu from '../../components/SortingOptionsMenu';
import CategoryList from '../../components/categoryList/CategoryList.js';
import LoadingWrapper from '../../utils/LoadingWrapper';
import { handleSortByDate, handleSortByPrice } from '../../utils/SortingFunctions';

const ListPage = () => {
  const { categories, currencyRates, user } = useContext(AuthContext);
  const { currency } = Object(user);

  const location = useLocation();
  console.log('location.search:', location.search);
  const queryParams = new URLSearchParams(location.search);

  const category = queryParams.get('category') || null;
  const make = queryParams.get('make') || null;
  const model = queryParams.get('model') || null;
  const type = queryParams.get('type') || null;
  const condition = queryParams.get('condition') || null;
  const year = queryParams.get('year') || null;
  const price_from = queryParams.get('price_from') || null;
  const price_to = queryParams.get('price_to') || null;

  console.log('category:', category);
  console.log('make:', make);
  console.log('model:', model);
  console.log('type:', type);
  console.log('condition:', condition);
  console.log('year:', year);
  console.log('price_from:', price_from);
  console.log('price_to:', price_to);

  const [searchedListings, setSearchedListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [priceFromState, setPriceFromState] = useState(price_from);
  const [priceToState, setPriceToState] = useState(price_to);
  const [makeState, setMakeState] = useState(make);
  const [modelState, setModelState] = useState(model);
  const [typeState, setTypeState] = useState(type);

  useEffect(() => {
    console.log('Query Parameters:', {
      category,
      make,
      model,
      type,
      condition,
      year,
      price_from,
      price_to,
    });
    const searchedListing = async () => {
      try {
        let price_from_conv = Number(
          Number(priceFromState) / currencyRates[currency?.currency_code] ||
            priceFromState
        ).toFixed(2);
        let price_to_conv = Number(
          Number(priceToState) / currencyRates[currency?.currency_code] || priceToState
        ).toFixed(2);

        console.log('price_to_conv', price_to_conv, price_from_conv);
        let url = `${SERVER_BASE_URL}?`;
        if (category) url += `category=${category}&`;
        if (makeState) url += `make=${makeState}&`;
        if (modelState) url += `model=${modelState}&`;
        if (typeState) url += `type=${typeState}&`;
        if (condition) url += `condition=${condition}&`;
        if (year) url += `year=${year}&`;
        if (price_from_conv) url += `price_from=${price_from_conv}&`;
        if (price_to_conv) url += `price_to=${price_to_conv}&`;

        if (url.endsWith('&')) {
          url = url.slice(0, -1);
        }
        console.log('finalUrl', url);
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
  }, [location.search, currencyRates, currency, priceFromState, priceToState, makeState, modelState, typeState]);

  useEffect(() => {
    setPriceFromState(price_from);
    setPriceToState(price_to);
    setMakeState(make);
    setModelState(model);
    setTypeState(type);
  }, [price_from, price_to, make, model, type]);

  console.log('locationsearch', location.search);
  const [categoryName, setCategoryName] = useState('');
  const [sortType, setSortType] = useState('Sort By');

  console.log('SearchFilter', searchedListings);
  return (
    <BuyerLayout>
      <div className='category-menu overflow-x-auto  block my-5'>
        <CategoryList
          className='flex flex-nowrap extraSm:hidden lg:flex overflow-x-scroll justify-between lg:w-full min-h-[88px] smallLg:gap-0 gap-4 bg-white 2xl:px-24 px-2 mt-3 smallLg:w-auto w-[900px]'
          activeCategory='md:w-[90px] md:h-[90px] w-[70px] h-[70px] bg-[#0D1A8B] border rounded-full flex justify-center items-center'
          unActiveCategory='md:w-[70px] md:h-[70px] w/[60px] h/[60px] bg-[#E0DEEE] border rounded-full flex justify-center items-center'
          onCategoryChange={category => {
            console.log(category);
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
          make={makeState}
          model={modelState}
          condition={condition}
          type={typeState}
          year={year}
          price_to={priceToState}
          price_from={priceFromState}
        />

        <div className='flex items-center justify-between mb-8'>
          <p className='md:text-2xl text-xl text-[#11133D] font-semibold capitalize'>
            {/* {selectedCategory?.name || "All"} For Sale */}
            {/* {`${categoryName || 'All'} For Sale`} */}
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
            {searchedListings.length === 0 ? (
              <div>No Listing Found</div>
            ) : (
              searchedListings?.map((listing, index) => {
                return <ListingItem key={index} itemData={listing} />;
              })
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
