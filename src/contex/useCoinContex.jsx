// src/context/useCoins.js
import { useContext } from "react";
import CoinsContext from "./CoinsContex";

const useCoins = () => useContext(CoinsContext);

export default useCoins;
