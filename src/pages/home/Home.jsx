import React from 'react';
import Banner from './components/banner/Banner';
import BestWorkers from './components/bestWorkers/BestWorkers';
import Testimonial from './components/banner/testimonial/Testimonial';

const Home = () => {
  return (
    <div className='bg-[#f4fbfa] px-2'>
      <Banner />
      <BestWorkers />
      <Testimonial/>
    </div>
  );
};

export default Home;