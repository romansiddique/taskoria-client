import React, { useEffect, useState } from 'react';
import useAuth from '../../../../../hooks/auth/useAuth';
import axios from 'axios';
import Loader from '../../../../../component/Loader';
import toast from 'react-hot-toast';


const BuyerTaskReview = () => {
  const { user } = useAuth();
  const [reviewTask, setReviewTask] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSubmission, setSelectedSubmission] = useState(null);

  useEffect(() => {
    const fetchBuyerTaskReview = async () => {
      try {
        const result = await axios.get(`${import.meta.env.VITE_SERVER_URL}/buyer-get-submit-collection/${user.email}`);
        setReviewTask(result.data);
        setLoading(false);
      } catch (error) {
        console.log('error when fetching buyer task for reviewing', error);
        setLoading(false);
      }
    };


    fetchBuyerTaskReview();
  }, [user]);

  // handle update status
  const handleStatusUpdate = async(id, status) => {
    try {
      const response = await axios.patch(`${import.meta.env.VITE_SERVER_URL}/buyer-update-submission-status/${id}`, {status: status})
      if (response.data.modifiedCount > 0) {
        toast.success('Approved')

        // update status
        setReviewTask(prev => 
          prev.map(task =>
            task._id === id ? {...task, status: status} : task
          )
        )
      }
    } catch (error) {
      toast.error(error.message)
      console.log(error);
    }
  }

  // handle reject btn
  const handleReject = async (id) => {
  try {
    const response = await axios.patch(`${import.meta.env.VITE_SERVER_URL}/buyer-reject-submission/${id}`)
    if (response.data) {
      toast.success('Submission rejected');
      // Update state locally without reload
      setReviewTask(prevTasks =>
        prevTasks.map(task =>
          task._id === id ? { ...task, status: "rejected" } : task
        )
      );
    }
  } catch (error) {
    toast.error('Failed to reject submission');
    console.log(error);
  }
}


  if (loading) {
    return <Loader/>; 
  }

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold text-[#144d48] mb-4">Pending Task Submissions</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow rounded">
          <thead className="bg-[#347f77] text-white">
            <tr>
              <th className="py-2 px-4 text-left">Worker Name</th>
              <th className="py-2 px-4 text-left">Task Title</th>
              <th className="py-2 px-4 text-left">Payable Amount</th>
              <th className="py-2 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {reviewTask.length > 0 ? (
              reviewTask.map((task) => (
                <tr key={task._id} className="border-b">
                  <td className="py-2 px-4">{task.worker_name}</td>
                  <td className="py-2 px-4">{task.task_title}</td>
                  <td className="py-2 px-4">{task.payable_amount} Coins</td>
                  <td className="py-2 px-4 flex flex-col md:flex-row gap-2 justify-center items-center">
                    <button
                      className="bg-[#347f77] text-white px-3 py-1 rounded hover:bg-[#144d48] transition w-full md:w-auto cursor-pointer"
                      onClick={() => setSelectedSubmission(task)}
                    >
                      View Submission
                    </button>
                    <button
                      disabled= {task.status === "approved"}
                      onClick={()=>handleStatusUpdate(task._id, "approved")}
                      className={`bg-[#367a73] text-white px-3 py-1 rounded transition w-full md:w-auto ${
                          task.status === "approved"
                            ? "bg-gray-400 text-white cursor-not-allowed"
                            : "bg-[#367a73] text-white hover:bg-[#144d48] cursor-pointer"
                      }`}
                    >
                      Approved
                    </button>
                    <button
                      onClick={()=> handleReject(task._id)}
                      className={` text-white px-3 py-1 rounded transition w-full md:w-auto ${
    task.status === "rejected" ? "bg-gray-400 cursor-not-allowed" : "bg-red-600 hover:bg-red-700 cursor-pointer"
  }`}
  disabled={task.status === "rejected"}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-4">No submissions found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* View Submission Modal */}
      {selectedSubmission && (
        <div className="fixed inset-0 flex justify-center items-center z-50">
          <div className="bg-white border-3 border-[#347f77] rounded shadow-lg w-11/12 md:w-1/2 p-4">
            <h3 className="text-xl font-bold text-[#144d48] mb-2">Submission Details</h3>
            <p>{selectedSubmission.submission_details}</p>
            <div className="mt-4 text-right">
              <button
                className="bg-[#347f77] text-white px-4 py-2 rounded hover:bg-[#144d48] transition cursor-pointer"
                onClick={() => setSelectedSubmission(null)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default BuyerTaskReview;
