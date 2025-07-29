import axios from "axios";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import {
  AiOutlinePlusCircle,
  AiOutlineFieldNumber,
  AiOutlineCalendar,
  AiOutlineFileImage,
  AiOutlineFileText,
} from "react-icons/ai";
import { FaTasks, FaMoneyBillAlt, FaInfoCircle } from "react-icons/fa";

import useUpdateCoins from "../../../../hooks/updateCoins/useUpdateCoins";
import useCoins from "../../../../contex/useCoinContex";
import useAuth from "../../../../hooks/auth/useAuth";

const DashAddNewTasks = () => {

  // title
  useEffect(() => {
    document.title = "Dashboard | Add new Task";
  }, []);

  const { user } = useAuth();
  const { coins, setCoins } = useCoins();
  const updateCoin = useUpdateCoins();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const [uploading, setUploading] = useState(false);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    setUploading(true);
    try {
      const response = await axios.post(
        `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_IMGBB_API_KEY}`,
        formData
      );
      const imageUrl = response.data.data.url;
      setValue("task_image_url", imageUrl);
      toast.success("Image uploaded successfully");
    } catch (error) {
      console.error("Image upload failed:", error);
      toast.error("Image upload failed");
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (data) => {
    // console.log("Form Data:", data);
    try {
      const totalPayable = data.required_workers * data.payable_amount;
      data.total_payable = totalPayable;
      data.buyer_email = user?.email;
      data.buyer_name = user?.displayName;

      if (totalPayable > coins) {
        return toast.error("Not available coin. Purchase coin");
      } else {
        const updateCoinValue = coins - totalPayable;
        const updateCoinResult = await updateCoin(updateCoinValue);
        if (updateCoinResult.modifiedCount > 0) {
          setCoins(updateCoinValue);
          // console.log("coin updated successfully in DB");
        } else {
          console.log("coin updated failed");
        }

        const response = await axios.post(
          `${import.meta.env.VITE_SERVER_URL}/taskoria-add-task`,
          data
        );
        if (response.data.insertedId) {
          toast.success("Task added successfully");
          reset();
        } else {
          toast.error("Failed to add task");
        }
      }
    } catch (error) {
      console.log("error add task", error);
      toast.error("something went wrong when add task....", error.message);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-5 rounded-xl bg-[#ecf3f2]">
      <h2 className="text-3xl font-bold mb-5 text-center text-[#144d48]">
        Add New Task
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        {/* Task Title */}
        <div className="flex flex-col">
          <label className="font-semibold mb-2 text-[#144d48] text-sm md:text-lg flex items-center gap-2">
            <FaTasks /> Task Title
          </label>
          <input
            {...register("task_title", { required: "Task title is required" })}
            type="text"
            placeholder="e.g. Watch my YouTube video and comment"
            className="p-3 rounded-md border border-gray-300 focus:border-[#347f77] focus:ring-1 focus:ring-[#347f77] text-sm outline-none transition-all duration-300"
          />
          {errors.task_title && (
            <span className="text-red-500 text-xs mt-1">
              {errors.task_title.message}
            </span>
          )}
        </div>

        {/* Required Workers */}
        <div className="flex flex-col">
          <label className="font-semibold mb-2 text-[#144d48] text-sm md:text-lg flex items-center gap-2">
            <AiOutlineFieldNumber /> Required Workers
          </label>
          <input
            {...register("required_workers", {
              required: "Required workers is required",
              valueAsNumber: true,
              min: { value: 1, message: "Value must be minimum 1" },
            })}
            type="number"
            min={1}
            placeholder="e.g. 100"
            className="p-3 rounded-md border border-gray-300 focus:border-[#347f77] focus:ring-1 focus:ring-[#347f77] text-sm outline-none transition-all duration-300"
          />
          {errors.required_workers && (
            <span className="text-red-500 text-xs mt-1">
              {errors.required_workers.message}
            </span>
          )}
        </div>

        {/* Payable Amount */}
        <div className="flex flex-col">
          <label className="font-semibold mb-2 text-[#144d48] text-sm md:text-lg flex items-center gap-2">
            <FaMoneyBillAlt /> Payable Amount (per worker)
          </label>
          <input
            {...register("payable_amount", {
              required: "Payable amount is required",
              valueAsNumber: true,
              min: { value: 1, message: "Value must be minimum 1" },
            })}
            type="number"
            min={1}
            placeholder="e.g. 10"
            className="p-3 rounded-md border border-gray-300 focus:border-[#347f77] focus:ring-1 focus:ring-[#347f77] text-sm outline-none transition-all duration-300"
          />
          {errors.payable_amount && (
            <span className="text-red-500 text-xs mt-1">
              {errors.payable_amount.message}
            </span>
          )}
        </div>

        {/* Completion Date */}
        <div className="flex flex-col">
          <label className="font-semibold mb-2 text-[#144d48] text-sm md:text-lg flex items-center gap-2">
            <AiOutlineCalendar /> Completion Date
          </label>
          <input
            {...register("completion_date", {
              required: "Completion date is required",
            })}
            type="date"
            className="p-3 rounded-md border border-gray-300 focus:border-[#347f77] focus:ring-1 focus:ring-[#347f77] text-sm outline-none transition-all duration-300"
          />
          {errors.completion_date && (
            <span className="text-red-500 text-xs mt-1">
              {errors.completion_date.message}
            </span>
          )}
        </div>

        {/* Submission Info */}
        <div className="flex flex-col">
          <label className="font-semibold mb-2 text-[#144d48] text-sm md:text-lg flex items-center gap-2">
            <FaInfoCircle /> Submission Info
          </label>
          <input
            {...register("submission_info", {
              required: "Submission info is required",
            })}
            type="text"
            placeholder="e.g. Screenshot of comment"
            className="p-3 rounded-md border border-gray-300 focus:border-[#347f77] focus:ring-1 focus:ring-[#347f77] text-sm outline-none transition-all duration-300"
          />
          {errors.submission_info && (
            <span className="text-red-500 text-xs mt-1">
              {errors.submission_info.message}
            </span>
          )}
        </div>

        {/* Task Image Upload */}
        <div className="flex flex-col">
          <label className="font-semibold mb-2 text-[#144d48] text-sm md:text-lg flex items-center gap-2">
            <AiOutlineFileImage /> Task Image Upload
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="cursor-pointer p-3 rounded-md border border-gray-300 focus:border-[#347f77] focus:ring-1 focus:ring-[#347f77] text-sm outline-none transition-all duration-300"
          />
          {uploading && (
            <span className="text-blue-500 text-xs mt-1">Uploading...</span>
          )}
          <input
            type="hidden"
            {...register("task_image_url", {
              required: "Task image URL is required",
            })}
          />
          {errors.task_image_url && (
            <span className="text-red-500 text-xs mt-1">
              {errors.task_image_url.message}
            </span>
          )}
        </div>

        {/* Task Detail */}
        <div className="flex flex-col lg:col-span-3">
          <label className="font-semibold mb-1 text-[#144d48] text-sm md:text-lg flex items-center gap-2">
            <AiOutlineFileText /> Task Detail
          </label>
          <textarea
            {...register("task_detail", {
              required: "Task detail is required",
            })}
            rows="3"
            placeholder="Write detailed description here..."
            className="p-3 rounded-md border border-gray-300 focus:border-[#347f77] focus:ring-1 focus:ring-[#347f77] text-sm outline-none transition-all duration-300"
          ></textarea>
          {errors.task_detail && (
            <span className="text-red-500 text-xs mt-1">
              {errors.task_detail.message}
            </span>
          )}
        </div>

        {/* Submit Button */}
        <div className="lg:col-span-3 flex justify-center">
          <button
            type="submit"
            className="flex items-center gap-2 bg-[#347f77] hover:bg-[#144d48] text-white px-6 py-3 rounded-md font-semibold shadow-md transition-all duration-300 cursor-pointer"
          >
            <AiOutlinePlusCircle className="text-xl" /> Add Task
          </button>
        </div>
      </form>
    </div>
  );
};

export default DashAddNewTasks;
