import React from 'react';

const WorkerApprovedSub = ({ approved }) => {
  // console.log('i am from approved', approved);

  return (
    <div className="p-4">
      <h2 className="text-xl md:text-2xl font-bold text-[#144d48] mb-4">Approved Submissions</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow rounded">
          <thead className="bg-[#347f77] text-white">
            <tr>
              <th className="py-2 px-4 text-left">Task Title</th>
              <th className="py-2 px-4 text-left">Payable Amount</th>
              <th className="py-2 px-4 text-left">Buyer Name</th>
              <th className="py-2 px-4 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {approved?.length > 0 ? (
              approved.map((task) => (
                <tr key={task._id} className="border-b border-[#144d48] hover:bg-gray-100">
                  <td className="py-2 px-4 border border-[#144d48]">{task.task_title}</td>
                  <td className="py-2 px-4 border border-[#144d48]">{task.payable_amount} Coins</td>
                  <td className="py-2 px-4 border border-[#144d48]">{task.Buyer_name}</td>
                  <td className="py-2 px-4 capitalize text-green-600 font-semibold border border-[#144d48]">
                    {task.status}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center py-4 text-gray-500">
                  No approved submissions found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default WorkerApprovedSub;
