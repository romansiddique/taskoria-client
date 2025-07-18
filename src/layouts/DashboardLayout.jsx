import React from 'react';
import DashboardNavbar from '../pages/dashboard/dashboardNavbar/DashboardNavbar';
import DashboardDrawer from '../pages/dashboard/dashboardDrawer/DashboardDrawer';
import DashboardBody from '../pages/dashboard/dashboardBody/DashboardBody';
import Footer from '../pages/home/components/footer/Footer';

const DashboardLayout = () => {
  return (
    <div>
      <DashboardNavbar />
      <div className='grid grid-cols-4'>
        <DashboardDrawer />
        <DashboardBody className='col-span-3'/>
      </div>
      <Footer/>
    </div>
  );
};

export default DashboardLayout;