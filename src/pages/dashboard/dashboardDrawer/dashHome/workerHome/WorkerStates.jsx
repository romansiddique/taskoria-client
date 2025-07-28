import React, { useEffect, useState } from 'react';
import useAuth from '../../../../../hooks/auth/useAuth';
import axios from 'axios';
import WorkerApprovedSub from './WorkerApprovedSub';

const WorkerStates = () => {
  const { user } = useAuth()
  const [states, setStates] = useState({})
  const [approved, setApproved] = useState(null)
  useEffect(() => {
    const fetchWorkerStates = async() => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/worker-states/${user.email}`)
        setStates(response.data)
        setApproved(response.data.approvedSubmission)
      } catch (error) {
        console.log('error',error);
      }
    }
    fetchWorkerStates()
  }, [user])

  // destructure states
  const { totalSubmission, totalPending, totalEarning } = states
  
  
  return (
    <div>
      <div className="mb-5 md:mb-6 lg:mb-9">
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {/* my total task */}
        <div className="bg-[#b0c6c5] px-3 lg:px-5 py-4 rounded-lg">
          <h1 className="text-xl md:text-2xl font-semibold mb-2 text-center">
            Total Submission
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-center">{ totalSubmission}</p>
        </div>
        {/* Total Pending Workers */}
        <div className="bg-[#b0c6c5] px-3 py-4 rounded-lg">
          <h1 className="text-xl md:text-2xl font-semibold mb-2 text-center">
            Pending Submission
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-center">{ totalPending}</p>
        </div>
        {/* Total Payments */}
        <div className="bg-[#b0c6c5] px-3 py-4 rounded-lg">
          <h1 className="text-xl md:text-2xl font-semibold mb-2 text-center">
          Total Earning
          </h1>
          <p className="text-2xl md:text-3xl font-bold text-center">{ totalEarning}</p>
        </div>
      </div>
      <div className="border-b-2 border-dotted mt-5 border-[#abe2e1]"></div>
      </div>
      
      <WorkerApprovedSub approved={approved}></WorkerApprovedSub>
    </div>
    
  );
};

export default WorkerStates;