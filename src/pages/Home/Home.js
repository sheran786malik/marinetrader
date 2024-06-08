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
    </BuyerLayout>
  );
};

export default HomePage;
