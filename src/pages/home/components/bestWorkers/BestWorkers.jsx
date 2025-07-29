import React, { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import axios from "axios";
import Loader from "../../../../component/Loader";

const BestWorkers = () => {
  const [topWorkers, setTopWorkers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBestWorkers = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/best-workers`);
        setTopWorkers(response.data);
        setLoading(false);
      } catch (error) {
        console.log("Error fetching best workers:", error);
        setLoading(false);
      }
    };

    fetchBestWorkers();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="py-8 px-4 bg-[#f4fbfa]">
      <h2 className="text-3xl font-bold text-center text-[#144d48] mb-6">
        Top 6 Best Workers
      </h2>
      <Marquee pauseOnHover gradient={false} speed={50} className="gap-4">
        {topWorkers.map((worker, index) => (
          <div
            key={index}
            className="min-w-[300px] max-w-[300px] h-[180px] bg-gradient-to-br from-[#e0f7fa] to-[#b2dfdb] p-4 rounded-2xl shadow-md hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 mx-2 flex flex-col justify-center"
          >
            <div className="flex items-center gap-4">
              <img
                src={worker.photoURL}
                alt={worker.name}
                className="w-16 h-16 rounded-full border-4 border-white shadow-md object-cover"
              />
              <div className="flex-1 overflow-hidden">
                <h3 className="text-lg font-bold text-[#144d48] truncate">
                  {worker.name}
                </h3>
                <p className="text-sm text-gray-600 truncate">{worker.email}</p>
              </div>
            </div>
            <div className="mt-3 text-center">
              <p className="text-sm text-gray-600">Available Coins</p>
              <p className="text-xl font-semibold text-green-600">
                {worker.coin} 🪙
              </p>
            </div>
          </div>
        ))}
      </Marquee>
    </div>
  );
};

export default BestWorkers;
