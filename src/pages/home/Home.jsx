import React, { useEffect } from 'react';
import Banner from './components/banner/Banner';
import BestWorkers from './components/bestWorkers/BestWorkers';
import Testimonial from './components/testimonial/Testimonial';
import FeatureHighlights from './components/featureHighlights/FeatureHighlights';
import FAQ from './components/faq/FAQ';
import HowItsWork from './components/howItsWork/HowItsWork';

const Home = () => {
  // title
        useEffect(() => {
          document.title = "Taskoria Home";
        }, []);
  return (
    <div className='bg-[#f4fbfa] px-2'>
      <Banner />
      <HowItsWork />
      <FeatureHighlights />
      <BestWorkers />
      <Testimonial />
      <FAQ />
    </div>
  );
};

export default Home;
