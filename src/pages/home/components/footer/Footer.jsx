import React from "react";
import taskoriaLogo from "../../../../assets/taskoria-log.png";
import { FaFacebook, FaGithub, FaInstagramSquare } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { AiOutlineCopyrightCircle } from "react-icons/ai";
const Footer = () => {
  return (
    <div className="bg-[#e3f4f4df] mt-3">
      <footer className="footer sm:footer-horizontal text-base-content px-10 pt-10 pb-3">
        <aside>
          <img
            className="w-15 md:w-20 rounded-full"
            src={taskoriaLogo}
            alt=""
          />
          <p className="text-base md:text-lg font-semibold text-[#144d48]">Taskoria Mini Marketplace.</p>
          <p className="text-sm md:text-base w-3/4">
            Taskoria connects buyers with skilled workers to get things done
            faster, easier and better.
          </p>
          <div>
            <ul className="flex gap-5 mt-2 md:mt-3">
              <a href=""><li className="text-2xl"> <FaFacebook></FaFacebook> </li></a>
              <a href=""><li className="text-2xl"><FaGithub /></li></a>
              <a href=""><li className="text-2xl"><FaInstagramSquare /></li></a>
              <a href="">  <li className="text-2xl"><FaXTwitter /></li></a>
            </ul>
          </div>
        </aside>
        <nav>
          <h6 className="footer-title text-[#144d48] ">Services</h6>
          <a className="link link-hover">Browse Task</a>
          <a className="link link-hover">Post Task</a>
          <a className="link link-hover">Become a worker</a>
          <a className="link link-hover">Dashboard</a>
        </nav>
        <nav>
          <h6 className="footer-title text-[#144d48] ">Company</h6>
          <a className="link link-hover">About us</a>
          <a className="link link-hover">Contact</a>
          <a className="link link-hover">Careers</a>
          <a className="link link-hover">Blog</a>
        </nav>
        <nav>
          <h6 className="footer-title text-[#144d48] ">Support</h6>
          <a className="link link-hover">Help Center</a>
          <a className="link link-hover">How Its Work</a>
          <a className="link link-hover">Contact Support</a>
        </nav>
        
        

      </footer>
      <div className="divider"></div>
      <div className="px-10 pb-3 flex flex-col md:flex-row md:justify-between items-center">
        <div className="flex gap-1 items-center">
          <h1 className="text-lg"><AiOutlineCopyrightCircle /></h1>
          <h1 className="text-base text-gray-600">taskoria, All rights reserved.</h1>
        </div>
        <div className="flex flex-col md:flex-row gap-2 md:gap-3 mt-2 md:mt-0">
          <h1 className="text-base text-gray-600 border-b cursor-pointer border-[#144d48]">privacy policy</h1>
          <h1 className="text-base text-gray-600 border-b cursor-pointer border-[#144d48]">terms & service</h1>
          <h1 className="text-base text-gray-600 border-b cursor-pointer border-[#144d48]">cookies setting</h1>
        </div>
      </div>
    </div>
  );
};

export default Footer;
