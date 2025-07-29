import React, { useEffect } from 'react';
import BuyerStates from './buyerHome/BuyerStates';
import BuyerTaskReview from './buyerHome/BuyerTaskReview';

const DashHomeBuyer = () => {
  // title
      useEffect(() => {
        document.title = "Dashboard | Buyer Home";
      }, []);
  return (
    <div>
      <BuyerStates />
      <BuyerTaskReview/>
    </div>
  );
};

export default DashHomeBuyer;