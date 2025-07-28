import React from 'react';
import { NavLink } from 'react-router';
import { AiFillHome, AiOutlineUnorderedList, AiOutlinePlusCircle } from 'react-icons/ai';
import { FaTasks, FaRegMoneyBillAlt, FaUsersCog, FaCoins } from 'react-icons/fa';
import { MdPayment } from 'react-icons/md';
import { RiFileList2Line } from 'react-icons/ri';
import { TiThMenu } from "react-icons/ti";
import './dashboardDrawerStyle.css'

const DashboardDrawer = ({ role }) => {
  console.log('i am from dashboard drawer', typeof(role), role);

  const handleDrawerClose = () => {
    document.getElementById('my-drawer').checked = false
  }

    const links = <>
    <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
        <NavLink
          to="/dashboard"
          end
          onClick={handleDrawerClose}
          className="flex items-center gap-2 p-2 w-full">
        <AiFillHome /> Home
      </NavLink>
    </li>

      {
        role === "worker" && (
          <>
              <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
        <NavLink
          to="/dashboard/task-list"
          onClick={handleDrawerClose}
          className="flex items-center gap-2 p-2 w-full">
        <AiOutlineUnorderedList /> Task List
      </NavLink>
            </li>
            
            <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
        <NavLink
          to="/dashboard/my-submission"
          onClick={handleDrawerClose}
          className="flex items-center gap-2 p-2 w-full">
        <RiFileList2Line /> My Submission
      </NavLink>
            </li>
            
            <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
        <NavLink
          to="/dashboard/withdrawals"
          onClick={handleDrawerClose}
          className="flex items-center gap-2 p-2 w-full">
        <FaRegMoneyBillAlt /> Withdrawals
      </NavLink>
    </li>
          </>
        )
      }

      {
        role === "buyer" && (
          <>
            <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
        <NavLink
          to="/dashboard/add-new-task"
          onClick={handleDrawerClose}
          className="flex items-center gap-2 p-2 w-full">
        <AiOutlinePlusCircle /> Add New Task
      </NavLink>
    </li>

    <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
      <NavLink to="/dashboard/my-tasks" onClick={handleDrawerClose} className="flex items-center gap-2 p-2 w-full">
        <FaTasks /> My Tasks
      </NavLink>
    </li>

    <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
      <NavLink to="/dashboard/purchaseCoin" onClick={handleDrawerClose} className="flex items-center gap-2 p-2 w-full">
        <FaCoins /> Purchase Coin
      </NavLink>
    </li>

    <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
      <NavLink to="/dashboard/payment-history" onClick={handleDrawerClose} className="flex items-center gap-2 p-2 w-full">
        <MdPayment /> Payment History
      </NavLink>
    </li>
          </>
        )
    }

    

    
      
      {
        role === "admin" && (
          <>
          <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
      <NavLink to="/dashboard/manage-users" onClick={handleDrawerClose} className="flex items-center gap-2 p-2 w-full">
        <FaUsersCog /> Manage Users
      </NavLink>
      </li>
            <li className="hover:bg-[#347f77] hover:text-white rounded-md transition-all font-semibold text-sm md:text-base">
      <NavLink to="/dashboard/manage-task" onClick={handleDrawerClose} className="flex items-center gap-2 p-2 w-full">
        <FaTasks /> Manage Task
      </NavLink>
    </li>
          </>
        )
      }

  
  </>;

  return (
    <>
      {/* Sidebar for medium and larger devices */}
      <div className="hidden md:block w-64 bg-[#ecf3f2] min-h-full p-2 mr-2 rounded-lg">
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
              <TiThMenu />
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
