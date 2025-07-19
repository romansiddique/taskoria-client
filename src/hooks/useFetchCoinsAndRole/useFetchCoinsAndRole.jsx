import axios from 'axios';
import React, { useEffect, useState } from 'react';
import useAuth from '../auth/useAuth';

const useFetchCoinsAndRole = () => {
  const { user } = useAuth();
  const [coins, setCoins] = useState(0)
  const [role, setRole] = useState('')
  
  // get coin data
  useEffect(() => {
    const fetchCoins = async () => {
      if (user?.email) {
        try {
          const res = await axios.get(`${import.meta.env.VITE_SERVER_URL}/coins/user/${user.email}`)
          setCoins(res.data.coin)
          setRole(res.data.role)
        } catch (error) {
          console.log('failed to fetch user coins', error);
        }
      }
    }

    fetchCoins()
  }, [user?.email])
  return {coins, role};
};

export default useFetchCoinsAndRole;