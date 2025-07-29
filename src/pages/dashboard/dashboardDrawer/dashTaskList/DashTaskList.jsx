
// Frontend - DashTaskList with Pagination
import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import Loader from "../../../../component/Loader";

const DashTaskList = () => {
  // title
        useEffect(() => {
          document.title = "Dashboard | All Task";
        }, []);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalTasks, setTotalTasks] = useState(0);
  const tasksPerPage = 6;

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${import.meta.env.VITE_SERVER_URL}/taskoria-add-task?page=${currentPage}&limit=${tasksPerPage}`
        );
        setTasks(response.data.tasks);
        setTotalTasks(response.data.totalCount);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching tasks", error);
      }
    };
    fetchTasks();
  }, [currentPage]);

  const totalPages = Math.ceil(totalTasks / tasksPerPage);

  if (loading) return <Loader />;

  return (
    <div className="p-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tasks.length === 0 && (
          <p className="text-center text-gray-600 col-span-full">
            No available tasks found.
          </p>
        )}

        {tasks.map((task) => (
          <div
            key={task._id}
            className="bg-[#e7f3f0] shadow-sm rounded-xl overflow-hidden border hover:shadow-xl transition transform hover:-translate-y-1"
          >
            <img
              src={task.task_image_url || "no image available for this task"}
              alt={task.task_title}
              className="w-full h-[50%] object-cover"
            />

            <div className="p-4 space-y-2">
              <h3 className="text-lg font-bold text-[#144d48]">
                {task.task_title}
              </h3>
              <p className="text-sm">
                <span className="font-semibold">Buyer:</span> {task.buyer_name}
              </p>
              <p className="text-sm">
                <span className="font-semibold">Completion Date:</span> {task.completion_date}
              </p>
              <p className="text-sm">
                <span className="font-semibold">Payable Amount:</span> {task.payable_amount}
              </p>
              <p className="text-sm">
                <span className="font-semibold">Required Workers:</span> {task.required_workers}
              </p>
              <Link
                to={`/dashboard/task-details/${task._id}`}
                className="btn mt-2 bg-gradient-to-r from-[#347f77] to-[#144d48] text-white px-4 py-2 rounded-md w-full hover:opacity-90 transition cursor-pointer"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-8 flex justify-center items-center space-x-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="cursor-pointer px-3 py-1 bg-[#144d48] text-white rounded disabled:opacity-50"
          >
            Prev
          </button>

          {[...Array(totalPages)].map((_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrentPage(i + 1)}
              className={`cursor-pointer px-3 py-1 rounded ${
                currentPage === i + 1
                  ? "bg-[#347f77] text-white"
                  : "bg-gray-200"
              }`}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="cursor-pointer px-3 py-1 bg-[#144d48] text-white rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default DashTaskList;
