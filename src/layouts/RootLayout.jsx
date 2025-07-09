import React from 'react';
import Navbar from '../pages/home/components/navbar/Navbar';
import Footer from '../pages/home/components/footer/Footer';
import { Outlet } from 'react-router';

const RootLayout = () => {
  return (
    <div>
      <Navbar></Navbar>
      <Outlet></Outlet>
      <Footer></Footer>
    </div>
  );
};

export default RootLayout;