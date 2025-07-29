import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Loader from '../../../../../component/Loader';
import { FaUsers, FaUserTie, FaCoins, FaMoneyBillWave } from 'react-icons/fa';

const AdminStates = () => {
  const [getCount, setGetCount] = useState({});
  const [totalPayableAmount, setTotalPayableAmount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/get-worker-buyer-coin-count`);
        setGetCount(response?.data);
      } catch (error) {
        console.log('error when show this admin count', error);
      }
    };

    const totalPayableAmount = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/get-payable-amount`);
        setTotalPayableAmount(response?.data);
      } catch (error) {
        console.log('error when get total payable amount', error);
      }
    };

    const fetchAll = async () => {
      await Promise.all([fetchCount(), totalPayableAmount()]);
      setLoading(false);
    };

    fetchAll();
  }, []);

  const { totalWorker, totalBuyer, totalAvailableCoin } = getCount;

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="bg-[#f4fbfa] py-10 px-4 lg:px-10 rounded-xl">
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Workers */}
        <div className="bg-white shadow-md border-l-4 border-[#347f77] rounded-xl p-6 hover:scale-105 transition-transform">
          <div className="flex items-center gap-4">
            <FaUsers className="text-4xl text-[#347f77]" />
            <div>
              <h4 className="text-lg font-semibold text-[#144d48]">Total Workers</h4>
              <p className="text-3xl font-bold text-[#144d48] mt-1">{totalWorker || 0}</p>
            </div>
          </div>
        </div>

        {/* Total Buyers */}
        <div className="bg-white shadow-md border-l-4 border-[#347f77] rounded-xl p-6 hover:scale-105 transition-transform">
          <div className="flex items-center gap-4">
            <FaUserTie className="text-4xl text-[#347f77]" />
            <div>
              <h4 className="text-lg font-semibold text-[#144d48]">Total Buyers</h4>
              <p className="text-3xl font-bold text-[#144d48] mt-1">{totalBuyer || 0}</p>
            </div>
          </div>
        </div>

        {/* Available Coins */}
        <div className="bg-white shadow-md border-l-4 border-[#347f77] rounded-xl p-6 hover:scale-105 transition-transform">
          <div className="flex items-center gap-4">
            <FaCoins className="text-4xl text-[#347f77]" />
            <div>
              <h4 className="text-lg font-semibold text-[#144d48]">Available Coins</h4>
              <p className="text-3xl font-bold text-[#144d48] mt-1">{totalAvailableCoin || 0}</p>
            </div>
          </div>
        </div>

        {/* Total Payments */}
        <div className="bg-white shadow-md border-l-4 border-[#347f77] rounded-xl p-6 hover:scale-105 transition-transform">
          <div className="flex items-center gap-4">
            <FaMoneyBillWave className="text-4xl text-[#347f77]" />
            <div>
              <h4 className="text-lg font-semibold text-[#144d48]">Total Payments</h4>
              <p className="text-3xl font-bold text-[#144d48] mt-1">{totalPayableAmount || 0}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 border-b-2 border-dotted border-[#347f77] w-full"></div>
    </div>
  );
};

export default AdminStates;
