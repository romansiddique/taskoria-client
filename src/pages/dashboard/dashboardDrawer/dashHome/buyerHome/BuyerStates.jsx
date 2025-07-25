import React, { useEffect, useState } from "react";
import useAuth from "../../../../../hooks/auth/useAuth";
import axios from "axios";
import Loader from "../../../../../component/Loader";

const BuyerStates = () => {
  const { user } = useAuth()
  const [totalTask, setTotalTask] = useState(0)
  const [pendingWorkers, setPendingWorkers] = useState(0)
  const [totalPayableAmount, setTotalPayableAmount] = useState(0)
  const [loading, setLoading] = useState(true)
  // total tasks stats
  useEffect(() => {
    setLoading(true)
    const fetchTotalTask = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/taskoria-buyer-task-count/${user?.email}`)
        setTotalTask(response.data.totalTasks)
      } catch (error) {
        console.log('error when fetch total task count', error);
      }
    }
    // pending task
    const fetchPendingTask = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/buyer-required-pending-worker-count/${user?.email}`)
        setPendingWorkers(response.data.pendingWorkers)
      }catch (error) {
        console.log('error when fetch pending task count', error);
      }
    }

    // total payment
    const fetchTotalPayment = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/buyer-total-payable-amount/${user?.email}`)
        setTotalPayableAmount(response.data.totalPayment)
      } catch (error) {
        console.log('error when fetch buyer total payment', error);
      }
    }

    const fetchAll = async () => {
      await Promise.all([
        fetchTotalTask(),
        fetchPendingTask(),
        fetchTotalPayment()
      ])
      setLoading(false)
    }

    fetchAll()
    
  },[user])

  if (loading) {
    return <Loader/>
  }

  return (
    <div className="mb-10">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {/* my total task */}
        <div className="bg-[#b0c6c5] px-3 lg:px-5 py-4 rounded-lg">
          <h1 className="text-xl md:text-2xl font-semibold mb-2 text-center">
            My Total Task
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-center">{ totalTask}</p>
        </div>
        {/* Total Pending Workers */}
        <div className="bg-[#b0c6c5] px-3 py-4 rounded-lg">
          <h1 className="text-xl md:text-2xl font-semibold mb-2 text-center">
            Total Pending Workers
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-center">{ pendingWorkers}</p>
        </div>
        {/* Total Payments */}
        <div className="bg-[#b0c6c5] px-3 py-4 rounded-lg">
          <h1 className="text-xl md:text-2xl font-semibold mb-2 text-center">
          Total Payments
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-center">{ totalPayableAmount}</p>
        </div>
      </div>
      <div className="border-b-2 border-dotted mt-5 border-[#abe2e1]"></div>
    </div>
  );
};

export default BuyerStates;
