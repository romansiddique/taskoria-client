import React, { useEffect, useState } from 'react';
import useAuth from '../../../../../hooks/auth/useAuth';
import axios from 'axios';
import WorkerApprovedSub from './WorkerApprovedSub';

// Import icons from react-icons
import { AiOutlineFileDone, AiOutlineClockCircle } from 'react-icons/ai';
import { FaMoneyBillWave } from 'react-icons/fa';

const WorkerStates = () => {
  const { user } = useAuth();
  const [states, setStates] = useState({});
  const [approved, setApproved] = useState(null);

  useEffect(() => {
    const fetchWorkerStates = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/worker-states/${user.email}`);
        setStates(response.data);
        setApproved(response.data.approvedSubmission);
      } catch (error) {
        console.log('error', error);
      }
    };
    fetchWorkerStates();
  }, [user]);

  const { totalSubmission, totalPending, totalEarning } = states;

  return (
    <div>
      <div className="mb-5 md:mb-6 lg:mb-9">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* Total Submission */}
          <div className="bg-white shadow-md rounded-xl p-5 border-t-4 border-[#347f77] hover:scale-105 duration-200 flex flex-col items-center">
            <AiOutlineFileDone className="text-[#347f77] text-6xl mb-2" />
            <h2 className="text-xl md:text-2xl font-bold text-[#144d48] text-center mb-2">Total Submission</h2>
            <p className="text-3xl md:text-4xl font-extrabold text-center text-[#347f77]">{totalSubmission}</p>
          </div>

          {/* Pending Submission */}
          <div className="bg-white shadow-md rounded-xl p-5 border-t-4 border-[#347f77] hover:scale-105 duration-200 flex flex-col items-center">
            <AiOutlineClockCircle className="text-[#347f77] text-6xl mb-2" />
            <h2 className="text-xl md:text-2xl font-bold text-[#144d48] text-center mb-2">Pending Submission</h2>
            <p className="text-3xl md:text-4xl font-extrabold text-center text-[#347f77]">{totalPending}</p>
          </div>

          {/* Total Earning */}
          <div className="bg-white shadow-md rounded-xl p-5 border-t-4 border-[#347f77] hover:scale-105 duration-200 flex flex-col items-center">
            <FaMoneyBillWave className="text-[#347f77] text-6xl mb-2" />
            <h2 className="text-xl md:text-2xl font-bold text-[#144d48] text-center mb-2">Total Earning</h2>
            <p className="text-3xl md:text-4xl font-extrabold text-center text-[#347f77]">{totalEarning}</p>
          </div>
        </div>

        <div className="border-b-2 border-dotted mt-6 border-[#abe2e1]"></div>
      </div>

      <WorkerApprovedSub approved={approved} />
    </div>
  );
};

export default WorkerStates;
