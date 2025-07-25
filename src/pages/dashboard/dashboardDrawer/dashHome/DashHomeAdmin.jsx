import React from 'react';
import AdminStates from './adminHome/AdminStates';
import AdminTaskReview from './adminHome/AdminTaskReview';

const DashHomeAdmin = () => {
  return (
    <div>
      <AdminStates />
      <AdminTaskReview/>
    </div>
  );
};

export default DashHomeAdmin;