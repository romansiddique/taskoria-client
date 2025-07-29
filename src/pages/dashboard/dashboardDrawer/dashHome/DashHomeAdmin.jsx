import React, { useEffect } from 'react';
import AdminStates from './adminHome/AdminStates';
import AdminTaskReview from './adminHome/AdminTaskReview';

const DashHomeAdmin = () => {
  // title
    useEffect(() => {
      document.title = "Dashboard | Admin Home";
    }, []);
  return (
    <div>
      <AdminStates />
      <AdminTaskReview/>
    </div>
  );
};

export default DashHomeAdmin;