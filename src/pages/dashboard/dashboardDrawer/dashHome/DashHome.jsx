import React from 'react';
import DashHomeWorker from './DashHomeWorker';
import DashHomeBuyer from './DashHomeBuyer';
import DashHomeAdmin from './DashHomeAdmin';
import useCoins from '../../../../contex/useCoinContex';

const DashHome = () => {

  const { role } = useCoins()
  const returnHomeByRole = () => {
    if (role === "worker") {
      return <DashHomeWorker/>
    }
    else if (role === "buyer") {
      return <DashHomeBuyer/>
    }
    else if (role == 'admin'){
      return <DashHomeAdmin/>
    }
  }

  return returnHomeByRole();
};

export default DashHome;