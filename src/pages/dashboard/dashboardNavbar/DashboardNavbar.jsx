import React from "react";
import { FiBell } from "react-icons/fi";
import taskoriaLogo from "../../../assets/taskoria-log.png";
// import useFetchCoinsAndRole from "../../../hooks/useFetchCoinsAndRole/useFetchCoinsAndRole";
import useAuth from "../../../hooks/auth/useAuth";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";

const DashboardNavbar = ({coins, role}) => {
  const {user, logOut} = useAuth()
  const navigate = useNavigate()

    const handleLogout = async() => {
    try {
      await logOut();
      toast.success('log out successful')
      navigate('/')
    }
    catch(logOutError) {
      toast.error('log out failed', logOutError.message)
    }
  }

  return (
    <div className="navbar bg-base-100 px-2 shadow-sm mb-3">
      {/* Logo */}
      <div className="flex items-center flex-1">
        <Link to={'/'}>
        <img
          className="w-10 md:w-12 rounded-full"
          src={taskoriaLogo}
          alt="Taskoria Logo"
        /></Link>
        <Link to={'/'}><h1 className="text-xl font-bold text-[#144d48] hidden md:block">Taskoria</h1></Link>
      </div>

      {/* Center content */}
      <div className="flex flex-col items-end mr-3 md:mr-5">
        
        {
          role !==  "admin" &&(
            <div className="flex items-center gap-2">
        <span className="text-sm md:text-base font-bold">Available Coin :</span>
          <span className="font-bold text-sm md:text-base">{coins}</span>
        </div>
          )
        }
        
        
        <div className="flex gap-2 mt-2 text-sm md:text-base font-bold">
          <h1>{role}</h1>
          <div className="border-r border-2 border-[#144d48] text-sm"></div>
          <h1>{ user?.displayName }</h1>
        </div>
      </div>

      {/* img */}
      <div className="dropdown dropdown-end mr-1 md:mr-3">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div className="w-8 md:w-10 rounded-full">
                <img
                  alt="Tailwind CSS Navbar component"
                  src={user?.photoURL}
                />
              </div>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a className="justify-between text-sm md:text-base font-bold hover:border-b-2 border-[#347f77] my-1">
                    Profile
                  </a>
              </li>
              <li>
                <button onClick={handleLogout} className="text-sm md:text-base font-bold hover:border-b-2 border-[#347f77] my-1">
                    Logout
                  </button>
              </li>
            </ul>
          </div>
      {/* Notification */}
      <div className="flex items-center">
        <div className="relative">
          <FiBell className="text-2xl lg:text-3xl" />
          <span className="absolute top-0 right-0 inline-flex items-center justify-center px-1 py-0.5 text-xs font-bold leading-none text-red-100 bg-red-600 rounded-full">
            3
          </span>
        </div>
      </div>
    </div>
  );
};

export default DashboardNavbar;
