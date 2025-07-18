import React from "react";
import { Link } from "react-router";
import taskoriaLogo from '../../../../assets/taskoria-log.png'
import PrimaryButton from "../../../../component/PrimaryButton";

import { RiCoinFill } from "react-icons/ri";

const Navbar = () => {
  return (
    <div>
      <div className="navbar bg-base-100 ">
        <div className="flex flex-1 items-center gap-1">
          <Link to={'/'}>
            <img className="w-8 md:w-10 lg:w-12 rounded-full" src={taskoriaLogo} alt="" />
          </Link>
          <Link to={'/'}>
            <h1 className="text-sm md:text-xl font-bold text-[#347f77] hidden md:block">Taskoria</h1>
          </Link>
          
        </div>  
        <div className="flex items-center gap-3">
          <div className="flex gap-2  md:mr-3">
            <RiCoinFill className="text-2xl text-[#f6ca08]" />
            <p className="font-bold text-lg md:text-xl">10</p>
          </div>
          <div className="mr-2 md:mr-3 text-sm md:text-base font-bold">
            <span className="hover:border-b-2 border-[#347f77]"><Link to={'/login'}>Log in </Link></span>
            /
            <span className="hover:border-b-2 border-[#347f77]"><Link to={'/register'}> Register</Link></span>
            </div>
          {/* <div className="dropdown dropdown-end">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-10 rounded-full">
                <img
                  alt="Tailwind CSS Navbar component"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a className="justify-between">
                  Profile
                  <span className="badge">New</span>
                </a>
              </li>
              <li>
                <a>Settings</a>
              </li>
              <li>
                <a>Logout</a>
              </li>
            </ul>
          </div> */}
        </div>

        <div>
          <PrimaryButton className="rounded-full">Join as developer</PrimaryButton>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
