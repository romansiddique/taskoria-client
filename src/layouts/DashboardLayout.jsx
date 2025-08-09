import React, { Suspense } from "react";
import DashboardNavbar from "../pages/dashboard/dashboardNavbar/DashboardNavbar";
import DashboardDrawer from "../pages/dashboard/dashboardDrawer/DashboardDrawer";
import Footer from "../pages/home/components/footer/Footer";
import { Outlet } from "react-router";
import useCoins from "../contex/useCoinContex";
import Loader from "../component/Loader";

const DashboardLayout = () => {
  const { coins, role } = useCoins();
  console.log('role from dashboard layout', role)
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <Suspense fallback={<h1>Loading Navbar...</h1>}>
        <DashboardNavbar coins={coins} role={role} />
      </Suspense>

      {/* Drawer + Main content */}
      <div className="md:flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Suspense fallback={<h1>Loading Sidebar...</h1>}>
          {role ? (
            <DashboardDrawer role={role} />
          ) : (
            <Loader/>
          )}
        </Suspense>

        {/* Main Content */}
        <div className="flex-1 p-4 overflow-y-auto rounded-lg bg-[#ecf3f2] h-[calc(100vh - 64px)] md:mr-2">
          <Outlet />
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default DashboardLayout;
