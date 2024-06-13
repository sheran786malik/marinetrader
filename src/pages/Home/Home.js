// import React from 'react';
// import BuyerLayout from '../../components/BuyerLayout/BuyerLayout';
// import HeroSection from '../../components/HeroSection/HeroSection';
// import SpotLight from '../../components/SpotLight/SpotLight';

// const HomePage = () => {
//   return (
//     <BuyerLayout showCategoryList={true}>
//       <HeroSection />
//       <SpotLight />
//     </BuyerLayout>
//   );
// };
// export default HomePage;

import React, { useContext } from 'react';
import { AuthContext } from '../../Context/AuthContext';
import BuyerLayout from '../../components/BuyerLayout/BuyerLayout';
import HeroSection from '../../components/HeroSection/HeroSection';
import SpotLight from '../../components/SpotLight/SpotLight';
import CategoryList from '../../components/categoryList/CategoryList.js';

const HomePage = () => {
  const { categories } = useContext(AuthContext);
  const { selectedCategory } = useContext(AuthContext);
  console.log('selectedCategory', selectedCategory);
  return (
    <BuyerLayout>
      {selectedCategory && (
          <div
          // className='category-menu overflow-x-auto sm:block hidden mt-8'
          className='category-menu block sm:overflow-x-auto overflow-x-scroll'
        >
        <CategoryList
           className='flex flex-nowrap lg:flex overflow-x-scroll justify-between lg:w-full min-h-[88px] smallLg:gap-0 gap-4 bg-white 2xl:px-24 px-2 mt-3 smallLg:w-auto w-[900px]'
           activeCategory='md:w-[90px] md:h-[90px] w-[70px] h-[70px] bg-[#0D1A8B] border rounded-full flex justify-center items-center'
           unActiveCategory='md:w-[70px] md:h-[70px] w-[60px] h-[60px] bg-[#E0DEEE] border rounded-full flex justify-center items-center'
            onCategoryChange={category => {
            console.log(category);
          }}
          onCategoryClick={() => {}}
          categories={categories}
        />
        </div>
      )}
      <>
      
        <HeroSection />
      </>
      {!selectedCategory && (
        <>
          <div
            // className='category-menu overflow-x-auto sm:block hidden mt-8'
            className='category-menu block sm:overflow-x-auto overflow-x-scroll mt-8'
          >
            <CategoryList
           className='flex flex-nowrap lg:flex overflow-x-scroll justify-between lg:w-full min-h-[88px] smallLg:gap-0 gap-4 bg-white 2xl:px-24 px-2 mt-3 smallLg:w-auto w-[900px]'
           activeCategory='md:w-[90px] md:h-[90px] w-[70px] h-[70px] bg-[#0D1A8B] border rounded-full flex justify-center items-center'
           unActiveCategory='md:w-[70px] md:h-[70px] w-[60px] h-[60px] bg-[#E0DEEE] border rounded-full flex justify-center items-center'
            onCategoryChange={category => {
            console.log(category);
          }}
          onCategoryClick={() => {}}
          categories={categories}
        />
          </div>
        </>
      )}
      {/* Brands Section */}

      {/* <div className='2xl:px-24 sm:px-10 px-6 mt-10'>
        <div className='flex justify-between items-center '>
          <div>
            <p className='text-[#11133D] text-[26px] font-semibold'>Brands</p>
          </div>
          <div>
            <p className='text-[#0D1A8B] border-b	border-[#0D1A8B]'>
              View All Brands
            </p>
          </div>
        </div>

        <div className='flex flex-wrap justify-start lg:justify-between items-center w-full lg:w-1/2 mt-10'>
          <div className='w-[90px] h-[90px] rounded-full bg-[#E0DEEE] flex justify-center items-center m-2'>
            <img src='/Toyta.png' />
          </div>
          <div className='w-[90px] h-[90px] rounded-full bg-[#E0DEEE] flex justify-center items-center m-2'>
            <img src='/bmw.png' />
          </div>
          <div className='w-[90px] h-[90px] rounded-full bg-[#E0DEEE] flex justify-center items-center m-2'>
            <img src='/honda.png' />
          </div>
          <div className='w-[90px] h-[90px] rounded-full bg-[#E0DEEE] flex justify-center items-center m-2'>
            <img src='/xon.png' />
          </div>
          <div className='w-[90px] h-[90px] rounded-full bg-[#E0DEEE] flex justify-center items-center m-2'>
            <img src='mercdies.png' />
          </div>
        </div>
      </div> */}

      <SpotLight />

      {/* Boat Section */}
      <div className='bg-[#F7FAFF] py-8 mt-20'>
        <div className='container mx-auto'>
          <div className='flex flex-col items-center text-center space-y-4'>
            <p className='md:text-[46px] text-[25px] font-bold text-[#11133D]'>
              Selling Your Watercraft is as Easy as
            </p>
            <p className='md:text-[15px] text-[10px]   text-center text[#696E9D]'>
              Follow these simple steps to list your boat and connect with
              potential buyers
              <br /> quickly and efficiently.
            </p>
          </div>
          <div className='flex justify-center items-center md:my-20 my-10'>
            <img
              src='/Group 1171275609.svg'
              className='w-full md:w-md lg:w-full xl:w-full hidden md:block'
            />
            <img
              src='/Mobile Design.svg'
              className='w-full md:w-md lg:w-full xl:w-full block md:hidden'
            />
          </div>

          {/* <div className='flex justify-between items-center'>
            <div>
              <img src='Arc 2.png' />
            </div>
            <div></div>
            <div></div>
          </div> */}
        </div>
      </div>
    </BuyerLayout>
  );
};

export default HomePage;
