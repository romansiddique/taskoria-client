import React from 'react';
import useFetchCoinsAndRole from '../../../../hooks/useFetchCoinsAndRole/useFetchCoinsAndRole';
import DashHomeWorker from './DashHomeWorker';
import DashHomeBuyer from './DashHomeBuyer';
import DashHomeAdmin from './DashHomeAdmin';

const DashHome = () => {

  const { role } = useFetchCoinsAndRole()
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