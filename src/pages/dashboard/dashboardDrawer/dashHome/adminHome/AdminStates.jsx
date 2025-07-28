import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Loader from '../../../../../component/Loader';

const AdminStates = () => {
  const [getCount, setGetCount] = useState({})
  const [totalPayableAmount, setTotalPayableAmount] = useState(0)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    const fetchCount = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/get-worker-buyer-coin-count`)
        setGetCount(response?.data)
      } catch (error) {
        console.log('error when show this admin count', error);
      }
    }

    // total payable amount
    const totalPayableAmount = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/get-payable-amount`)
        setTotalPayableAmount(response?.data)
      } catch (error) {
        console.log('error when get total payable amount', error);
      }
    }

    const fetchAll = async () => {
    await Promise.all([
      fetchCount(),
      totalPayableAmount()
    ])
      setLoading(false)
    }
    
    fetchAll()
  }, [])
  
  
  const { totalWorker, totalBuyer, totalAvailableCoin } = getCount
  
  if (loading) {
    return <Loader/>
  }

  return (
    <div className="mb-10">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {/* total worker */}
        <div className="bg-[#b0c6c5] px-3 lg:px-5 py-4 rounded-lg">
          <h1 className="text-xl md:text-2xl font-semibold mb-2 text-center">
            Total worker
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-center">{ totalWorker || 0}</p>
        </div>
        {/* Total buyer */}
        <div className="bg-[#b0c6c5] px-3 py-4 rounded-lg">
          <h1 className="text-xl md:text-2xl font-semibold mb-2 text-center">
            Total buyer
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-center">{ totalBuyer || 0}</p>
        </div>
        {/* total available coin(sum of all users coin ) */}
        <div className="bg-[#b0c6c5] px-3 py-4 rounded-lg">
          <h1 className="text-xl md:text-2xl font-semibold mb-2 text-center">
          Total available coin
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-center">{ totalAvailableCoin || 0}</p>
        </div>
          {/* total payments */}
          <div className="bg-[#b0c6c5] px-3 py-4 rounded-lg">
          <h1 className="text-xl md:text-2xl font-semibold mb-2 text-center">
          Total payments
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-center">{totalPayableAmount || 0 }</p>
        </div>
      </div>
      <div className="border-b-2 border-dotted mt-5 border-[#abe2e1]"></div>
    </div>
  );
};

export default AdminStates;