import React from 'react';
import { Link } from 'react-router';
import { AiFillHome, AiOutlineUnorderedList, AiOutlinePlusCircle } from 'react-icons/ai';
import { FaTasks, FaRegMoneyBillAlt, FaHistory, FaUsersCog, FaCoins } from 'react-icons/fa';
import { MdPayment } from 'react-icons/md';
import { RiFileList2Line } from 'react-icons/ri';

const DashboardDrawer = () => {

  const links = <>
    <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
      <Link className="flex items-center gap-2 p-2 w-full">
        <AiFillHome /> Home
      </Link>
    </li>

    <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
      <Link className="flex items-center gap-2 p-2 w-full">
        <AiOutlineUnorderedList /> Task List
      </Link>
    </li>

    <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
      <Link className="flex items-center gap-2 p-2 w-full">
        <RiFileList2Line /> My Submission
      </Link>
    </li>

    <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
      <Link className="flex items-center gap-2 p-2 w-full">
        <FaRegMoneyBillAlt /> Withdrawals
      </Link>
    </li>

    <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
      <Link className="flex items-center gap-2 p-2 w-full">
        <AiOutlinePlusCircle /> Add New Task
      </Link>
    </li>

    <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
      <Link className="flex items-center gap-2 p-2 w-full">
        <FaTasks /> My Tasks
      </Link>
    </li>

    <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
      <Link className="flex items-center gap-2 p-2 w-full">
        <FaCoins /> Purchase Coin
      </Link>
    </li>

    {/* <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
      <Link className="flex items-center gap-2 p-2 w-full">
        <MdPayment /> Payment History
      </Link>
    </li>

    <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
      <Link className="flex items-center gap-2 p-2 w-full">
        <FaUsersCog /> Manage Users
      </Link>
    </li>

    <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
      <Link className="flex items-center gap-2 p-2 w-full">
        <FaTasks /> Manage Task
      </Link>
    </li> */}
  </>;

  return (
    <>
      {/* Sidebar for medium and larger devices */}
      <div className="hidden md:block w-64 bg-[#ecf3f2] min-h-full p-4 mr-3 rounded-lg">
        <ul className="menu text-base-content space-y-2">
          {links}
        </ul>
      </div>

      {/* Drawer for small devices */}
      <div className="md:hidden">
        <div className="drawer">
          <input id="my-drawer" type="checkbox" className="drawer-toggle" />
          <div className="drawer-content">
            <label htmlFor="my-drawer" className="btn bg-[#347f77] text-white border-none m-2">
              Open Menu
            </label>
          </div>
          <div className="drawer-side z-40">
            <label htmlFor="my-drawer" className="drawer-overlay"></label>
            <ul className="menu bg-[#ecf3f2] text-base-content w-64 p-4 space-y-2">
              {links}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};

export default DashboardDrawer;
