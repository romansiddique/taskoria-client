import React from 'react';
import Banner from './components/banner/Banner';
import BestWorkers from './components/bestWorkers/BestWorkers';
import Testimonial from './components/testimonial/Testimonial';
import FeatureHighlights from './components/featureHighlights/FeatureHighlights';
import FAQ from './components/faq/FAQ';

const Home = () => {
  return (
    <div className='bg-[#f4fbfa] px-2'>
      <Banner />
      <BestWorkers />
      <Testimonial />
      <FeatureHighlights />
      <FAQ/>
    </div>
  );
};

export default Home;