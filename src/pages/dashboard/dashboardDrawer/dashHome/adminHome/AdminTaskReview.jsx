import React, { useEffect, useState } from "react";
import axios from "axios";
import Loader from "../../../../../component/Loader";
import toast from "react-hot-toast";

const AdminTaskReview = () => {
  const [withdrawals, setWithdrawals] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWithdrawals = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_SERVER_URL}/pending-withdrawals-request`
        );
        setWithdrawals(res.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching withdrawal data", error);
        setLoading(false);
      }
    };
    fetchWithdrawals();
  }, []);

  // accept withdraw request
  const handleAcceptRequest = async(withdraw) => {
    // console.log(withdraw);
    try {
      const response = await axios.patch(`${import.meta.env.VITE_SERVER_URL}/update-withdrawals-request/${withdraw._id}`)
      if (response.data.UpdateResult.modifiedCount > 0) {
        const updateStatusFilter = withdrawals.filter(w => w._id !== withdraw._id)
        setWithdrawals(updateStatusFilter)
      toast.success('Approved withdrawals request')
    }
    } catch (error) {
      console.log('error when update withdrawals request', error);
      toast.error('error when approved withdrawals request')
    }
  }

  if (loading) {
    return (
      <div>
        <h2 className="text-xl md:text-3xl font-bold mb-4 text-center text-[#144d48]">
          Pending Withdrawal Requests
        </h2>
        <Loader />
      </div>
    );
  }

  return (
    <div className="p-4 rounded-xl bg-[#ecf3f2]">
      <h2 className="text-xl md:text-3xl font-bold mb-4 text-center text-[#144d48]">
        Pending Withdrawal Requests
      </h2>

      {withdrawals.length === 0 ? (
        <p className="text-center text-gray-600">No pending withdrawal requests.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full bg-white rounded-md text-xs md:text-sm">
            <thead>
              <tr className="bg-[#347f77] text-white">
                <th className="py-3 px-4 text-center border">#</th>
                <th className="py-3 px-4 text-center border">User Email</th>
                <th className="py-3 px-4 text-center border">Withdraw Coin</th>
                <th className="py-3 px-4 text-center border">Amount (Dollar)</th>
                <th className="py-3 px-4 text-center border">Payment System</th>
                <th className="py-3 px-4 text-center border">Account Number</th>
                  <th className="py-3 px-4 text-center border">Status</th>
                  <th className="py-3 px-4 text-center border">Requested Date</th>
                <th className="py-3 px-4 text-center border">Requested Time</th>
                <th className="py-3 px-4 text-center border">Action</th>
                
              </tr>
            </thead>
            <tbody>
              {withdrawals.map((withdraw, index) => (
                <tr
                  key={withdraw._id}
                  className="border-b hover:bg-gray-100 text-center"
                >
                  <td className="py-2 px-4 border">{index + 1}</td>
                  <td className="py-2 px-4 border">{withdraw.email}</td>
                  <td className="py-2 px-4 border">{withdraw.withdrawal_coin}</td>
                  <td className="py-2 px-4 border">{withdraw.withdrawal_amount}</td>
                  <td className="py-2 px-4 border">{withdraw.payment_system}</td>
                  <td className="py-2 px-4 border">{withdraw.account_number}</td>
                  <td className="py-2 px-4 border">
                    <span className="bg-[#347f77] text-white px-3 py-2 rounded-full text-xs">
                      {withdraw.status}
                    </span>
                  </td>
                  <td className="py-2 px-4 border">{withdraw.request_date}</td>
                  <td className="py-2 px-4 border">{withdraw.request_time}</td>
                  <td className="py-2 px-4 border">
                    <button
                      onClick={()=>handleAcceptRequest(withdraw)}
                      className="bg-[#347f77] text-white px-4 py-2 rounded-md text-xs md:text-sm hover:bg-[#144d48] transition cursor-pointer"
                      // No onClick or handler changes as requested
                    >
                        Accept Request 
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminTaskReview;
