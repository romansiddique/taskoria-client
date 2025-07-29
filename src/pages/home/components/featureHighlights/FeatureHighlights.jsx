import React from 'react';
import { FaUserCheck, FaMoneyBillWave, FaCheckCircle, FaStar } from 'react-icons/fa';

const FeatureHighlights = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 md:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 bg-[#F1FAF9]">

      {/* Total Users */}
      <div
        className="bg-[#357873] text-white rounded-xl p-6 md:p-10 flex flex-col items-center justify-center sm:col-span-2 lg:col-span-3 h-[150px] md:h-[300px]"
        data-aos="zoom-in"
      >
        <h2 className="text-3xl md:text-5xl font-bold text-center">25K+ Active Users</h2>
        <p className="mt-3 md:mt-4 text-lg md:text-xl text-center">Our community keeps growing every day</p>
      </div>

      {/* Free Access */}
      <div
        className="bg-[#134E4A] text-white rounded-xl p-6 md:p-10 md:col-span-2 lg:col-span-1 flex flex-col items-center justify-center h-[150px] md:h-[300px] sm:col-span-1"
        data-aos="zoom-in"
      >
        <h2 className="text-2xl md:text-4xl font-bold flex items-center gap-2 text-center">
          <FaCheckCircle className="text-green-300" /> Not 100% Free
        </h2>
        <p className="mt-2 md:mt-3 text-center text-base md:text-lg">
          Always have a charge when user withdraw.
        </p>
      </div>

      {/* Coins Earned */}
      <div
        className="bg-black text-white rounded-xl p-6 md:p-8 flex flex-col items-center justify-center h-[150px] md:h-[200px] sm:col-span-2 lg:col-span-2"
        data-aos="zoom-in"
      >
        <h2 className="text-xl md:text-4xl font-bold flex items-center gap-2 text-center">
          <FaMoneyBillWave className="text-green-400" /> 50K+ Coins Earned
        </h2>
        <p className="mt-2 text-sm md:text-xl text-center">Earned by hardworking taskers</p>
      </div>

      {/* Positive Reviews */}
      <div
        className="bg-black text-white rounded-xl p-6 md:p-8 flex flex-col items-center justify-center h-[150px] md:h-[200px] sm:col-span-2 lg:col-span-2"
        data-aos="zoom-in"
      >
        <h2 className="text-xl md:text-4xl font-bold flex items-center gap-2 text-center">
          <FaStar className="text-yellow-400" /> 1.2K+ Positive Reviews
        </h2>
        <p className="mt-2 text-sm md:text-xl text-center">Given by satisfied buyers</p>
      </div>

    </section>
  );
};

export default FeatureHighlights;
