import axios from 'axios';
import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { useParams } from 'react-router';
import Loader from '../../../../component/Loader';

const TaskDetails = () => {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submissionDetails, setSubmissionDetails] = useState("");

  useEffect(() => {
    const fetchTaskDetails = async () => {
      try {
        const result = await axios.get(`${import.meta.env.VITE_SERVER_URL}/task-details/${id}`);
        setTask(result.data);
        setLoading(false);
      } catch (error) {
        console.log('task details error found', error);
        toast.error('task details is not found');
        setLoading(false);
      }
    };
    fetchTaskDetails();
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submission Details:", submissionDetails);
    // TODO: send submission data to server here
    
  }

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="p-3">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col md:flex-row">
        {/* Image Section */}
        <div className="md:w-[50%]">
          <img
            src={task.task_image_url}
            alt={task.task_title}
            className="w-full object-cover h-full"
          />
        </div>

        {/* Details Section */}
        <div className="md:w-1/2 p-2 md:p-6 space-y-2 md:space-y-3">
          <h2 className="text-xl md:text-2xl font-bold text-[#144d48]">{task.task_title}</h2>

          <p className="text-sm md:text-base">
            <span className="font-semibold">Buyer:</span> {task.buyer_name}
          </p>

          <p className="text-sm md:text-base">
            <span className="font-semibold">Completion Date:</span> {task.completion_date}
          </p>

          <p className="text-sm md:text-base">
            <span className="font-semibold">Payable Amount:</span> {task.payable_amount} Coins
          </p>

          <p className="text-sm md:text-base">
            <span className="font-semibold">Required Workers:</span> {task.required_workers}
          </p>

          <p className="text-sm md:text-base">
            <span className="font-semibold">Details:</span> {task.task_detail}
          </p>

          <p className="text-sm md:text-base">
            <span className="font-semibold">Submission Info:</span> {task.submission_info}
          </p>

          {/* Complete Button */}
          <button
            className="btn mt-2 bg-gradient-to-r from-[#347f77] to-[#144d48] text-white px-4 py-2 rounded-md w-full hover:opacity-90 transition cursor-pointer"
            onClick={() => document.getElementById('submission_modal').showModal()}
          >
            Complete Task
          </button>
        </div>
      </div>

      {/* Submission Modal */}
      <dialog id="submission_modal" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg mb-3">Submit Task Details</h3>
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">Submission Details</label>
              <textarea
                value={submissionDetails}
                onChange={(e) => setSubmissionDetails(e.target.value)}
                required
                rows="4"
                className="w-full border rounded p-2 focus:outline-none focus:border-[#347f77]"
              ></textarea>
            </div>

            <div className="modal-action">
              <button
                type="submit"
                className="bg-[#347f77] text-white px-4 py-2 rounded hover:bg-[#144d48] transition cursor-pointer"
              >
                Submit
              </button>
              <button
                type="button"
                className="btn cursor-pointer"
                onClick={() => document.getElementById('submission_modal').close()}
              >
                Close
              </button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
};

export default TaskDetails;
