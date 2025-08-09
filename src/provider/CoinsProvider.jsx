// src/context/CoinsProvider.jsx
import React, { useState, useEffect } from "react";
import axios from "axios";
import useAuth from "../hooks/auth/useAuth";
import CoinsContext from "../contex/CoinsContex";

const CoinsProvider = ({ children }) => {
  const { user } = useAuth();
  const [coins, setCoins] = useState(0);
  const [role, setRole] = useState("");

  // fetch coins and role when user email changes
  useEffect(() => {
    const fetchCoins = async () => {
      if (user?.email) {
        try {
          setTimeout(async () => {
          const res = await axios.get(`${import.meta.env.VITE_SERVER_URL}/coins/user/${user.email}`);
          setCoins(res.data?.coin || 0);
          setRole(res.data?.role || "");
        }, 2000); 
        } catch (error) {
          console.log("Failed to fetch user coins", error);
        }
      }
    };
    fetchCoins();
  }, [user?.email]);

  return (
    <CoinsContext.Provider value={{ coins, role, setCoins }}>
      {children}
    </CoinsContext.Provider>
  );
};

export default CoinsProvider;
