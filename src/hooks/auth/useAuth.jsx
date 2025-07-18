import React, { useContext } from 'react';
import { AuthContex } from '../../contex/AuthContex';

const useAuth = () => {
  return useContext(AuthContex);
};

export default useAuth;