import React from 'react';
import BuyerLayout from '../../components/BuyerLayout/BuyerLayout';
import HeroSection from '../../components/HeroSection/HeroSection';
import SpotLight from '../../components/SpotLight/SpotLight';

const HomePage = () => {
  return (
    <BuyerLayout showCategoryList={true}>
      <HeroSection />
      <SpotLight />
    </BuyerLayout>
  );
};

export default HomePage;
