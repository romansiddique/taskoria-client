import React, { useEffect, useState } from 'react';
import useAuth from '../../../../hooks/auth/useAuth';
import axios from 'axios';
import Loader from '../../../../component/Loader';

const DashPaymentHistory = () => {
  // title
        useEffect(() => {
          document.title = "Dashboard | Payment History";
        }, []);
  const { user } = useAuth()
  const [paymentHistory, setPaymentHistory] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchPaymentHistory = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/payment-history/${user?.email}`)
        setPaymentHistory(response.data)
        setLoading(false)
      } catch (error) {
        console.log('error when fetch payment history', error);
      }
    }
    fetchPaymentHistory()
  }, [user])
  
  if (loading) {
    return (
      <div>
        <h2 className="text-xl md:text-3xl font-bold text-center text-[#144d48] mb-4">
        My Payment History
        </h2>
        <Loader/>
      </div>
    )
  }


  
  return (
    <div>
      {
        paymentHistory.length === 0 ? (
        <h2 className="text-xl md:text-3xl font-bold text-center text-[#144d48] mb-4">There has nothing payment history</h2>
        ):(<div className="p-4 rounded-xl bg-[#ecf3f2]">
      <h2 className="text-xl md:text-3xl font-bold text-center text-[#144d48] mb-4">
        My Payment History
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-md text-xs md:text-sm">
          <thead>
            <tr className="bg-[#347f77] text-white">
              <th className="py-3 px-4 text-center border">Email</th>
              <th className="py-3 px-4 text-center border">Coins</th>
              <th className="py-3 px-4 text-center border">Price ($)</th>
              <th className="py-3 px-4 text-center border">Date</th>
              <th className="py-3 px-4 text-center border">Time</th>
            </tr>
          </thead>
          <tbody>
            {paymentHistory.map((payment, index) => (
              <tr key={index} className="border-b hover:bg-gray-100">
                <td className="py-2 px-4 border text-center">{payment.email}</td>
                <td className="py-2 px-4 border text-center">{payment.coins}</td>
                <td className="py-2 px-4 border text-center">${payment.price}</td>
                <td className="py-2 px-4 border text-center">{payment.date}</td>
                <td className="py-2 px-4 border text-center">{payment.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>)
      }
      
    </div>
    
  );
};

export default DashPaymentHistory;
