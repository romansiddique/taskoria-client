import React, { useEffect, useState } from "react";
import useAuth from "../../../../hooks/auth/useAuth";
import axios from "axios";
import Loader from "../../../../component/Loader";

const DashMySubmission = () => {
  // title
        useEffect(() => {
          document.title = "Dashboard | My Submission";
        }, []);
  const { user } = useAuth();
  const [mySubmission, setMySubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchMySubmission = async () => {
      try {
        const result = await axios.get(
          `${import.meta.env.VITE_SERVER_URL}/submit-work/${user?.email}`
        );
        setMySubmission(result.data);
        setLoading(false);
      } catch (error) {
        console.log("error to fetch my submission data", error);
      }
    };
    fetchMySubmission();
  }, [user]);

  if (loading) {
    return <Loader />;
  }
  return (
  <div className="p-4 rounded-xl bg-[#ecf3f2]">
    <h2 className="text-xl md:text-3xl font-bold text-center text-[#144d48] mb-4">
      My Submissions
    </h2>

    <div className="overflow-x-auto">
      <table className="min-w-full bg-white rounded-md text-xs md:text-sm">
        <thead>
          <tr className="bg-[#347f77] text-white">
            <th className="py-3 px-4 text-left border">Task Title</th>
            <th className="py-3 px-4 text-left border">Submission</th>
            <th className="py-3 px-4 text-left border">Payable</th>
            <th className="py-3 px-4 text-left border">Buyer</th>
            <th className="py-3 px-4 text-left border">Date</th>
            <th className="py-3 px-4 text-left border">Status</th>
          </tr>
        </thead>
        <tbody>
          {mySubmission && mySubmission.map((submission) => (
            <tr key={submission._id} className="border-b hover:bg-gray-100">
              <td className="py-2 px-4 border">{submission.task_title}</td>
              <td className="py-2 px-4 border">{submission.submission_details}</td>
              <td className="py-2 px-4 border">{submission.payable_amount} Coins</td>
              <td className="py-2 px-4 border">{submission.Buyer_name}</td>
              <td className="py-2 px-4 border">{submission.current_date}</td>
              <td className="py-2 px-4 border">
                <span
                  className={`px-2 py-2 rounded-lg text-white text-xs md:text-sm ${
                    submission.status === "pending"
                      ? "bg-[#347f77]"
                      : submission.status === "approved"
                      ? "bg-[#347f77]"
                      : "bg-red-600"
                  }`}
                >
                  {submission.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

};

export default DashMySubmission;
