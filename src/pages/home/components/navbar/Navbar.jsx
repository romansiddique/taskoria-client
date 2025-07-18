import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import taskoriaLogo from "../../../../assets/taskoria-log.png";
import PrimaryButton from "../../../../component/PrimaryButton";

import { RiCoinFill } from "react-icons/ri";
import useAuth from "../../../../hooks/auth/useAuth";
import toast from "react-hot-toast";
import axios from "axios";

const Navbar = () => {
  const { user, logOut } = useAuth();
  const [coins, setCoins] = useState(0)
  const [role, setRole] = useState('')
  const navigate = useNavigate()
  // console.log("i am from navbar", user.displayName);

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

  // get coin data
  useEffect(() => {
    const fetchCoins = async () => {
      if (user?.email) {
        try {
          const res = await axios.get(`${import.meta.env.VITE_SERVER_URL}/coins/user/${user.email}`)
          setCoins(res.data.coin)
          setRole(res.data.role)
        } catch (error) {
          console.log('failed to fetch user coins', error);
        }
      }
    }

    fetchCoins()
  }, [user?.email])

  return (
    <div>
      <div className="navbar bg-base-100 ">
        <div className="flex flex-1 items-center gap-1">
          <Link to={"/"}>
            <img
              className="w-8 md:w-10 lg:w-12 rounded-full"
              src={taskoriaLogo}
              alt=""
            />
          </Link>
          <Link to={"/"}>
            <h1 className="text-sm md:text-xl font-bold text-[#347f77] hidden md:block">
              Taskoria
            </h1>
          </Link>
        </div>
        <div className="flex items-center gap-2">

          {/* available coin */}
          {user && (
            <div className="flex gap-1  md:mr-3">
              <RiCoinFill className="text-2xl text-[#f6ca08]" />
              <p className="font-bold text-lg md:text-xl">{ coins}</p>
            </div>
          )}

          {/* show log in and register depends on user */}
          {!user && (
            <div className="mr-2 md:mr-3 text-sm md:text-base font-bold">
              <span className="hover:border-b-2 border-[#347f77]">
                <Link to={"/login"}>Log in </Link>
              </span>
              /
              <span className="hover:border-b-2 border-[#347f77]">
                <Link to={"/register"}> Register</Link>
              </span>
            </div>
          )}

          {/* show dashboard  */}
          {user && (
            <div className="mr-1 md:mr-2 font-bold">
              <span className="hover:border-b-2 border-[#347f77] text-sm md:text-base">
                <Link to={"/dashboard"}>Dashboard </Link>
              </span>
            </div>
          )}
          {user && (
            <div className="dropdown dropdown-end mr-2">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar"
              >
                <div className="w-6 md:w-10 rounded-full">
                  <img
                    alt="user photo"
                    src={user?.photoURL}
                  />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box md:w-2xs z-1 mt-2 p-2 shadow"
              >
                <div className="flex flex-col justify-center items-center">
                  <li className="text-sm font-semibold">{user?.displayName}</li>
                  <li className="text-sm font-semibold">Role : {role}</li>
                  <li className="text-sm font-semibold text-gray-400 mb-2">
                    {user.email}
                  </li>
                </div>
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
          )}
        </div>

        <a href="https://github.com/Programming-Hero-Web-Course4/b11a12-client-side-romansiddique">
          <div>
          <PrimaryButton className="rounded-full">
            Join as developer
          </PrimaryButton>
        </div>
        </a>
      </div>
    </div>
  );
};

export default Navbar;
