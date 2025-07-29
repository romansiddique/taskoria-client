import React from 'react';
import { Carousel } from 'react-responsive-carousel';
import banner1 from '../../../../assets/freelancerWorking.json';
import banner2 from '../../../../assets/moneySaving.json';
import banner3 from '../../../../assets/post.json';

import "react-responsive-carousel/lib/styles/carousel.min.css";
import Lottie from 'lottie-react';
// import PrimaryButton from '../../../../component/PrimaryButton';

const Banner = () => {
  return (
    <div className="h-[50vh] md:h-[60vh] lg:h-[70vh] w-full rounded-sm mb-14 bg-[#ecf7f7]">
      <Carousel
        autoPlay
        infiniteLoop
        showStatus={false}
        showIndicators={false}
        showThumbs={false}
        className="rounded-sm"
      >

        {/* Banner 1 */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-x-10 px-5 md:px-10 lg:px-20 rounded-sm h-[50vh] md:h-[60vh] lg:h-[70vh] text-black">
          <div className="flex-1 text-center md:text-left space-y-5">
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold">Complete Tasks <br /> <span className='text-[#347f77]'>Earn Instantly</span></h1>
            <p className="text-sm md:text-base lg:text-lg max-w-md">Join thousands of micro-task workers and start earning today with simple tasks that fit your schedule.</p>
            {/* <PrimaryButton className="rounded-full bg-[#144d48]">Explore Tasks</PrimaryButton> */}
          </div>
          <div className="flex-1 flex justify-center">
            <Lottie
              animationData={banner1}
              loop
              className="w-40 md:w-60 lg:w-full"
            />
          </div>
        </div>

        {/* Banner 2 */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-x-10 px-5 md:px-10 lg:px-20 rounded-sm h-full text-black">
          <div className="flex-1 text-center md:text-left space-y-5">
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold">Get Tasks Done <br /> <span className='text-[#347f77]'>Quickly?</span> </h1>
            <p className="text-sm md:text-base lg:text-lg max-w-md">Post your micro-tasks and get them completed efficiently by skilled workers worldwide.</p>
            {/* <PrimaryButton className="rounded-full">Post a Task</PrimaryButton> */}
          </div>
          <div className="flex-1 flex justify-center">
            <Lottie
              animationData={banner2}
              loop
              className="w-40 md:w-60 lg:w-11/12 pb-3"
            />
          </div>
        </div>

        {/* Banner 3 */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-x-10 px-5 md:px-10 lg:px-20 rounded-sm h-full text-black">
          <div className="flex-1 text-center md:text-left space-y-5">
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold">Monetize Your <br /> <span className='text-[#347f77]'>Free Time</span> </h1>
            <p className="text-sm md:text-base lg:text-lg max-w-md">Earn rewards by completing simple online tasks anytime, anywhere.</p>
            {/* <PrimaryButton className="rounded-full">Earn Rewards</PrimaryButton> */}
          </div>
          <div className="flex-1 flex justify-center">
            <Lottie
              animationData={banner3}
              loop
              className="w-40 md:w-60 lg:w-full"
            />
          </div>
        </div>

      </Carousel>
    </div>
  );
};

export default Banner;
