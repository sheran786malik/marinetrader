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

  return (
    <BuyerLayout>
      <HeroSection />
      <div className='category-menu overflow-x-auto sm:block hidden my-5'>
        <CategoryList
          className='flex flex-nowrap justify-between lg:w-full min-h-[88px] smallLg:gap-0 gap-4 bg-white 2xl:px-24 sm:px-10 px-2 mt-3 sm:mb-6 smallLg:w-auto w-[900px]'
          activeCategory='w-[90px] h-[90px] bg-[#0D1A8B] border rounded-full flex justify-center items-center'
          unActiveCategory='w-[90px] h-[90px] bg-[#E0DEEE] border rounded-full flex justify-center items-center'
          onCategoryChange={category => {
            console.log(category);
          }}
          onCategoryClick={() => {}}
          categories={categories}
        />
      </div>
      <SpotLight />

      <div className='bg-[#F7FAFF] py-8 mt-20'>
        <div className='container mx-auto'>
          <div className='flex flex-col items-center text-center space-y-4'>
            <p className='md:text-[46px] text-[25px] font-bold text-[#11133D]'>
              Selling Your Boat is as Easy as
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
              className='w-full md:w-md lg:w-full xl:w-full'
            />
          </div>
        </div>
      </div>
    </BuyerLayout>
  );
};

export default HomePage;
