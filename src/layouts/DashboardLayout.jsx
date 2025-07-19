import React from 'react';
import DashboardNavbar from '../pages/dashboard/dashboardNavbar/DashboardNavbar';
import DashboardDrawer from '../pages/dashboard/dashboardDrawer/DashboardDrawer';
import DashboardBody from '../pages/dashboard/dashboardBody/DashboardBody';
import Footer from '../pages/home/components/footer/Footer';

const DashboardLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <DashboardNavbar />

      <div className="flex flex-1 overflow-y-scroll mb-3">
        {/* Sidebar */}
        <DashboardDrawer />

        {/* Main content */}
        <div className="flex-1 p-4 overflow-y-auto bg-[#ecf3f2] rounded-lg">
          <DashboardBody />
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default DashboardLayout;
