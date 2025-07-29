import axios from 'axios';
import React from 'react';
import useAuth from '../auth/useAuth';

const useUpdateCoins = () => {
  const {user} = useAuth()

  const updateCoin = async (newCoin) => {
    try {
      const response =  await axios.patch(`${import.meta.env.VITE_SERVER_URL}/coins/user/${user.email}`, { newCoin })
      // console.log("coin update successful", response.data);
      return response.data
    } catch(error) {
      console.log('field to update user coin', error);
      throw error
    }
  }

  return updateCoin
};

export default useUpdateCoins;