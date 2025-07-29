import axios from "axios";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../../../hooks/auth/useAuth";
import toast from "react-hot-toast";
import Swal from "sweetalert2";
import Loader from "../../../../component/Loader";

const DashMyTasks = () => {
  // title
        useEffect(() => {
          document.title = "Dashboard | My Task";
        }, []);
  const { user } = useAuth();
  const [myTask, setMytasks] = useState(null);
  const [selectedTask, setSelectedTask] = useState(null);
  const [loading, setLoading] = useState(true)

  // react hook form
  const { register, handleSubmit, reset } = useForm();

  // fetch my task
  useEffect(() => {
    setLoading(true)
    const fetchMyTasks = async () => {
      try {
        const myTasksResult = await axios.get(
          `${import.meta.env.VITE_SERVER_URL}/taskoria-my-add-task/${
            user?.email
          }`
        );
        setMytasks(myTasksResult.data);
        setLoading(false)
      } catch (error) {
        console.log("error for fetching buyer task that he/she added", error);
      }
    };
    fetchMyTasks();
  }, [user]);

  // useEffect(() => {
  //   console.log("My tasks", myTask);
  // }, [myTask]);

  // handle update
  const handleUpdateClick = (task) => {
    setSelectedTask(task);
    // reset form values with selected task
    reset({
      title: task.task_title,
      detail: task.task_detail,
      submission: task.submission_info,
    });

    document.getElementById("update_task_modal").showModal();
  };

  

  const onSubmit = async (data) => {
    // console.log("Updated task data:", data);
    const updatedData = {
      task_title: data.title,
      task_detail: data.detail,
      submission_info: data.submission,
    };
    // TODO: send updated data to backend here
    try {
      const response = await axios.patch(
        `${import.meta.env.VITE_SERVER_URL}/taskoria-buyer-update-task/${
          selectedTask._id
        }`,
        updatedData
      );
      // console.log("i am updated data", response.data);
      if (response.data.modifiedCount > 0) {
        // update local myTask state
        setMytasks((prevTasks) =>
          prevTasks.map((task) =>
            task._id === selectedTask._id
              ? {
                  ...task,
                  task_title: data.title,
                  task_detail: data.detail,
                  submission_info: data.submission,
                }
              : task
          )
        );
        document.getElementById("update_task_modal").close();
        Swal.fire({
          position: "center",
          icon: "success",
          title: "Data updated successfully",
          showConfirmButton: false,
          timer: 2000,
        });
      } else {
        toast.error("Data updated error");
      }
    } catch (error) {
      console.log("error updating task", error);
    }
  };


  // handle delete
  const handleDeleteClick = async (task) => {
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
        const response = await axios.delete(`${import.meta.env.VITE_SERVER_URL}/taskoria-buyer-delete-task/${task._id}`);
        // console.log("Delete response", response.data);

        if (response.data.deletedCount > 0) {
          // Update myTask state using filter
          const updatedTasks = myTask.filter(t => t._id !== task._id);
          setMytasks(updatedTasks);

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
    return <Loader/>
  }

  return (
    <div className="p-4 rounded-xl bg-[#ecf3f2]">
      <h2 className="text-xl md:text-3xl font-bold text-center text-[#144d48] mb-4">
        My Tasks
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-md text-xs md:text-sm">
          <thead>
            <tr className="bg-[#347f77] text-white">
              <th className="py-3 px-4 text-left border">Title</th>
              <th className="py-3 px-4 text-left border">Detail</th>
              <th className="py-3 px-4 text-left border">Submission</th>
              <th className="py-3 px-4 text-left border">Completion Date</th>
              <th className="py-3 px-4 text-left border">Workers</th>
              <th className="py-3 px-4 text-left border">Payable</th>
              <th className="py-3 px-4 text-left border">Total</th>
              <th className="py-3 px-4 text-left border">Status</th>
              <th className="py-3 px-4 text-center border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {myTask &&
              myTask.map((task) => (
                <tr key={task._id} className="border-b hover:bg-gray-100">
                  <td className="py-2 px-4 border">{task.task_title}</td>
                  <td className="py-2 px-4 border">{task.task_detail}</td>
                  <td className="py-2 px-4 border">{task.submission_info}</td>
                  <td className="py-2 px-4 border">{task.completion_date}</td>
                  <td className="py-2 px-4 border">{task.required_workers}</td>
                  <td className="py-2 px-4 border">{task.payable_amount}</td>
                  <td className="py-2 px-4 border">{task.total_payable}</td>
                  <td className="py-2 px-4 border">
                    {task.status || "Pending"}
                  </td>
                  <td className="py-2 px-4 border">
                    <div className="flex flex-col md:flex-row items-center justify-center gap-2">
                      <button
                        onClick={() => handleUpdateClick(task)}
                        className="bg-[#347f77] text-white px-3 py-1 rounded-md text-xs md:text-sm hover:bg-[#144d48] transition cursor-pointer"
                      >
                        Update
                      </button>
                      <button
                        onClick={() => handleDeleteClick(task)}
                        className="bg-red-500 text-white px-3 py-1 rounded-md text-xs md:text-sm hover:bg-red-700 transition cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* Update Task Modal */}
      <dialog id="update_task_modal" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg mb-3 text-[#144d48]">Update Task</h3>

          {selectedTask && (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="text-sm font-semibold">Title</label>
                <input
                  {...register("title", { required: true })}
                  type="text"
                  className="w-full p-2 border rounded mt-1 focus:outline-none focus:border-2 focus:shadow-xl focus:border-[#347f77]"
                />
              </div>

              <div>
                <label className="text-sm font-semibold">Task Detail</label>
                <textarea
                  {...register("detail", { required: true })}
                  rows={3}
                  className="w-full p-2 border rounded mt-1 focus:outline-none focus:border-2 focus:shadow-xl focus:border-[#347f77]"
                ></textarea>
              </div>

              <div>
                <label className="text-sm font-semibold">Submission Info</label>
                <input
                  {...register("submission", { required: true })}
                  type="text"
                  className="w-full p-2 border rounded mt-1 focus:outline-none focus:border-2 focus:shadow-xl focus:border-[#347f77]"
                />
              </div>

              <div className="modal-action">
                <button
                  type="submit"
                  className="bg-[#347f77] text-white px-4 py-2 rounded-md hover:bg-[#144d48] transition cursor-pointer"
                >
                  Update
                </button>

                <button
                  className="btn"
                  type="button"
                  onClick={() =>
                    document.getElementById("update_task_modal").close()
                  }
                >
                  Close
                </button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </div>
  );
};

export default DashMyTasks;
