import React from 'react';
import { useForm } from 'react-hook-form';
import { AiOutlinePlusCircle } from 'react-icons/ai';

const DashAddNewTasks = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = data => {
    console.log("Form Data:", data);
    const totalPayable = data.required_workers * data.payable_amount;
    console.log("Total Payable Amount:", totalPayable);
  };

  return (
    <div className="max-w-6xl mx-auto p-8 rounded-xl bg-[#ecf3f2]">
      <h2 className="text-3xl font-bold mb-10 text-center text-[#144d48]">Add New Task</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        
        {/* Task Title */}
        <div className="flex flex-col">
          <label className="font-semibold mb-2 text-[#144d48] text-sm">Task Title</label>
          <input
            {...register('task_title', { required: 'Task title is required' })}
            type="text"
            placeholder="e.g. Watch my YouTube video and comment"
            className="p-3 rounded-md border border-gray-300 focus:border-[#347f77] focus:ring-1 focus:ring-[#347f77] text-sm outline-none transition-all duration-300"
          />
          {errors.task_title && <span className="text-red-500 text-xs mt-1">{errors.task_title.message}</span>}
        </div>

        {/* Required Workers */}
        <div className="flex flex-col">
          <label className="font-semibold mb-2 text-[#144d48] text-sm">Required Workers</label>
          <input
            {...register('required_workers', { required: 'Required workers is required', valueAsNumber: true, min: {value: 1, message: "Value must be minimum 1"} })}
            type="number"
            min={1}
            placeholder="e.g. 100"
            className="p-3 rounded-md border border-gray-300 focus:border-[#347f77] focus:ring-1 focus:ring-[#347f77] text-sm outline-none transition-all duration-300"
          />
          {errors.required_workers && <span className="text-red-500 text-xs mt-1">{errors.required_workers.message}</span>}
        </div>

        {/* Payable Amount */}
        <div className="flex flex-col">
          <label className="font-semibold mb-2 text-[#144d48] text-sm">Payable Amount (per worker)</label>
          <input
            {...register('payable_amount', { required: 'Payable amount is required', valueAsNumber: true, min:{value: 1, message: "value must be minium 1"} })}
            type="number"
            min={1}
            placeholder="e.g. 10"
            className="p-3 rounded-md border border-gray-300 focus:border-[#347f77] focus:ring-1 focus:ring-[#347f77] text-sm outline-none transition-all duration-300"
          />
          {errors.payable_amount && <span className="text-red-500 text-xs mt-1">{errors.payable_amount.message}</span>}
        </div>

        {/* Completion Date */}
        <div className="flex flex-col">
          <label className="font-semibold mb-2 text-[#144d48] text-sm">Completion Date</label>
          <input
            {...register('completion_date', { required: 'Completion date is required' })}
            type="date"
            className="p-3 rounded-md border border-gray-300 focus:border-[#347f77] focus:ring-1 focus:ring-[#347f77] text-sm outline-none transition-all duration-300"
          />
          {errors.completion_date && <span className="text-red-500 text-xs mt-1">{errors.completion_date.message}</span>}
        </div>

        {/* Submission Info */}
        <div className="flex flex-col">
          <label className="font-semibold mb-2 text-[#144d48] text-sm">Submission Info</label>
          <input
            {...register('submission_info', { required: 'Submission info is required' })}
            type="text"
            placeholder="e.g. Screenshot of comment"
            className="p-3 rounded-md border border-gray-300 focus:border-[#347f77] focus:ring-1 focus:ring-[#347f77] text-sm outline-none transition-all duration-300"
          />
          {errors.submission_info && <span className="text-red-500 text-xs mt-1">{errors.submission_info.message}</span>}
        </div>

        {/* Task Image URL */}
        <div className="flex flex-col">
          <label className="font-semibold mb-2 text-[#144d48] text-sm">Task Image URL</label>
          <input
            {...register('task_image_url', { required: 'Task image URL is required' })}
            type="text"
            placeholder="e.g. https://imagebb.com/your-task-image"
            className="p-3 rounded-md border border-gray-300 focus:border-[#347f77] focus:ring-1 focus:ring-[#347f77] text-sm outline-none transition-all duration-300"
          />
          {errors.task_image_url && <span className="text-red-500 text-xs mt-1">{errors.task_image_url.message}</span>}
        </div>

        {/* Task Detail */}
        <div className="flex flex-col lg:col-span-3">
          <label className="font-semibold mb-2 text-[#144d48] text-sm">Task Detail</label>
          <textarea
            {...register('task_detail', { required: 'Task detail is required' })}
            rows="3"
            placeholder="Write detailed description here..."
            className="p-3 rounded-md border border-gray-300 focus:border-[#347f77] focus:ring-1 focus:ring-[#347f77] text-sm outline-none transition-all duration-300"
          ></textarea>
          {errors.task_detail && <span className="text-red-500 text-xs mt-1">{errors.task_detail.message}</span>}
        </div>

        {/* Submit Button */}
        <div className="lg:col-span-3 flex justify-center mt-4">
          <button type="submit" className="flex items-center gap-2 bg-[#347f77] hover:bg-[#144d48] text-white px-6 py-3 rounded-md font-semibold shadow-md transition-all duration-300">
            <AiOutlinePlusCircle className="text-xl" /> Add Task
          </button>
        </div>

      </form>
    </div>
  );
};

export default DashAddNewTasks;
