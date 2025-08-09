import axios from 'axios';
import React, { useEffect, useState } from 'react';
import Loader from '../../../../component/Loader';
import Swal from 'sweetalert2';


const DashManageTask = () => {
  // title
      useEffect(() => {
        document.title = "Dashboard | Manage Task";
      }, []);
  const [allTask, setAllTask] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchAllTask = async ()=>{
      try {
        const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/taskoria-add-task`)
        setAllTask(response.data.tasks)
        setLoading(false)
      } catch (error) {
        console.log('error when fetch all taskoria task', error);
      }
    }
    fetchAllTask()
  },[])
  // static data


  const handleDeleteClick = async (id) => {
  Swal.fire({
    title: "Are you sure?",
    text: "Once deleted, you won’t be able to revert this.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#347f77",
    confirmButtonText: "Yes, delete it!"
  }).then(async (result) => {
    if (result.isConfirmed) {
      try {
        const response = await axios.delete(`${import.meta.env.VITE_SERVER_URL}/taskoria-buyer-delete-task/${id}`);
        // console.log("Delete response", response.data);

        if (response.data.deletedCount > 0) {
          // Update allTask state using filter
          const updatedTasks = allTask.filter(t => t._id !== id);
          setAllTask(updatedTasks);

          // Show success message
          Swal.fire({
            title: "Deleted!",
            text: "Your task has been deleted.",
            icon: "success",
            timer: 2000
          });
        }
      } catch (error) {
        console.log("Error deleting task", error);
        Swal.fire({
          title: "Error!",
          text: "There was an error deleting your task.",
          icon: "error"
        });
      }
    }
  });
  };

  if (loading) {
    return (
      <div className='p-4'>
        <h2 className="text-xl md:text-2xl font-bold text-[#144d48] mb-4">Manage Tasks</h2>
        <Loader/>
      </div>
    )
  }


  return (
    <div className="p-4">
      <h2 className="text-xl md:text-2xl font-bold text-[#144d48] mb-4">Manage Tasks</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow rounded">
          <thead className="bg-[#347f77] text-white">
            <tr>
              <th className="py-2 px-4 text-center">Image</th>
              <th className="py-2 px-4 text-center">Title</th>
              <th className="py-2 px-4 text-center">Buyer</th>
              <th className="py-2 px-4 text-center">Email</th>
              <th className="py-2 px-4 text-center">Workers</th>
              <th className="py-2 px-4 text-center">Amount</th>
              <th className="py-2 px-4 text-center">Deadline</th>
              <th className="py-2 px-4 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {
              allTask.map(task => (
                <tr key={task._id} className="border-b border-[#144d48] hover:bg-gray-100">
                  <td className="py-2 px-4 border border-[#144d48] text-center">
                    <img
                      src={task.task_image_url}
                      alt="Task"
                      className="w-12 h-12 rounded-md object-cover mx-auto"
                    />
                  </td>
                  <td className="py-2 px-4 border border-[#144d48] text-center">{task.task_title}</td>
                  <td className="py-2 px-4 border border-[#144d48] text-center">{task.buyer_name}</td>
                  <td className="py-2 px-4 border border-[#144d48] text-center">{task.buyer_email}</td>
                  <td className="py-2 px-4 border border-[#144d48] text-center">{task.required_workers}</td>
                  <td className="py-2 px-4 border border-[#144d48] text-center">${task.payable_amount}</td>
                  <td className="py-2 px-4 border border-[#144d48] text-center">{task.completion_date}</td>
                  <td className="py-2 px-4 border border-[#144d48] text-center">
                    <button
                      onClick={() => handleDeleteClick(task._id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            }
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DashManageTask;
