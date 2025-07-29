import React, { useEffect, useState } from "react";
import useAuth from "../../../../../hooks/auth/useAuth";
import axios from "axios";
import Loader from "../../../../../component/Loader";
import { FaTasks, FaUserClock, FaDollarSign } from "react-icons/fa";

const BuyerStates = () => {
  const { user } = useAuth();
  const [totalTask, setTotalTask] = useState(0);
  const [pendingWorkers, setPendingWorkers] = useState(0);
  const [totalPayableAmount, setTotalPayableAmount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const fetchTotalTask = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_SERVER_URL}/taskoria-buyer-task-count/${user?.email}`);
        setTotalTask(res.data.totalTasks);
      } catch (err) {
        console.error("Error fetching total tasks", err);
      }
    };

    const fetchPendingTask = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_SERVER_URL}/buyer-required-pending-worker-count/${user?.email}`);
        setPendingWorkers(res.data.pendingWorkers);
      } catch (err) {
        console.error("Error fetching pending workers", err);
      }
    };

    const fetchTotalPayment = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_SERVER_URL}/buyer-total-payable-amount/${user?.email}`);
        setTotalPayableAmount(res.data.totalPayment);
      } catch (err) {
        console.error("Error fetching payments", err);
      }
    };

    const fetchAll = async () => {
      await Promise.all([
        fetchTotalTask(),
        fetchPendingTask(),
        fetchTotalPayment(),
      ]);
      setLoading(false);
    };

    fetchAll();
  }, [user]);

  if (loading) return <Loader />;

  const stats = [
    {
      title: "My Total Task",
      value: totalTask,
      icon: <FaTasks className="text-4xl text-[#144d48]" />,
    },
    {
      title: "Total Pending Workers",
      value: pendingWorkers,
      icon: <FaUserClock className="text-4xl text-[#144d48]" />,
    },
    {
      title: "Total Payments",
      value: totalPayableAmount,
      icon: <FaDollarSign className="text-4xl text-[#144d48]" />,
    },
  ];

  return (
    <div className="mb-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((item, idx) => (
          <div
            key={idx}
            className="bg-[#f4fbfa] border border-[#d3ebe9] rounded-2xl p-6 shadow hover:shadow-md transition"
          >
            <div className="flex items-center justify-center mb-4">
              {item.icon}
            </div>
            <h3 className="text-center text-xl font-bold text-[#144d48] mb-2">
              {item.title}
            </h3>
            <p className="text-center text-3xl font-extrabold text-[#347f77]">
              {item.value}
            </p>
          </div>
        ))}
      </div>
      <div className="border-b-4 border-dotted border-[#347f77] mt-10 w-full"></div>
    </div>
  );
};

export default BuyerStates;
