import React, { Suspense } from "react";
import DashboardNavbar from "../pages/dashboard/dashboardNavbar/DashboardNavbar";
import DashboardDrawer from "../pages/dashboard/dashboardDrawer/DashboardDrawer";
import Footer from "../pages/home/components/footer/Footer";
import { Outlet } from "react-router";
import useFetchCoinsAndRole from "../hooks/useFetchCoinsAndRole/useFetchCoinsAndRole";

const DashboardLayout = () => {
    const {coins, role} = useFetchCoinsAndRole()
  return (
    <div className="min-h-screen">
      <Suspense fallback={<h1>i am loading</h1>}>
        <DashboardNavbar coins={coins} role={role}></DashboardNavbar>
      </Suspense>
      <div className="md:flex flex-1 overflow-hidden">
        <Suspense fallback={<h1>i am loading</h1>}>
            <DashboardDrawer role={ role} />
        </Suspense>
        {/* Main content */}
        <div className="flex-1 p-4 overflow-y-auto rounded-lg bg-[#ecf3f2]  h-[calc(100vh - 64px)]  md:mr-2">
          <Outlet></Outlet>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default DashboardLayout;
