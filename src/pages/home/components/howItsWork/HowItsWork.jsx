import React, { useEffect } from "react";
import { FaClipboardList, FaUserCheck, FaCheckCircle, FaLock } from "react-icons/fa";
import { Link } from "react-router";
import AOS from "aos";
import "aos/dist/aos.css";

const steps = [
  {
    icon: <FaClipboardList className="text-4xl text-[#347f77]" />,
    title: "Post a Task",
    description: "Buyers can post a task with details and requirements easily.",
  },
  {
    icon: <FaUserCheck className="text-4xl text-[#347f77]" />,
    title: "Choose a Worker",
    description: "Select the best-fit worker from the list of interested candidates.",
  },
  {
    icon: <FaCheckCircle className="text-4xl text-[#347f77]" />,
    title: "Get It Done",
    description: "The worker completes the task professionally and on time.",
  },
  {
    icon: <FaLock className="text-4xl text-[#347f77]" />,
    title: "Pay Securely",
    description: "Once you're satisfied, pay securely using our system.",
  },
];

const HowItsWorks = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <section className="bg-[#f4fbfa] py-16 px-4 md:px-10">
      <div className="max-w-6xl mx-auto text-center">
        <h2
          className="text-4xl font-bold text-[#347f77] mb-4"
          data-aos="zoom-in"
        >
          How It Works
        </h2>
        <p className="text-gray-600 mb-10" data-aos="fade-up">
          A simple and secure way to get your tasks done or earn coins as a worker.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition duration-300"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="mb-4">{step.icon}</div>
              <h3 className="text-xl font-semibold text-[#144d48] mb-2">
                {step.title}
              </h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>

        <Link to="/register">
          <button
            className="mt-10 bg-[#347f77] hover:bg-[#2a6a64] text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition duration-300 cursor-pointer"
            data-aos="zoom-in-up"
          >
            Get Started
          </button>
        </Link>
      </div>
    </section>
  );
};

export default HowItsWorks;
