import React, { useEffect } from "react";
import { FaCoins } from "react-icons/fa";
import useAuth from "../../../../hooks/auth/useAuth";
import axios from "axios";
import Swal from "sweetalert2";
import useCoins from "../../../../contex/useCoinContex";

const DashPurchaseCoin = () => {
  // title
        useEffect(() => {
          document.title = "Dashboard | Purchase Coin";
        }, []);
  const { user } = useAuth();
  const {setCoins} = useCoins()
  const packages = [
    { coins: 10, price: 1 },
    { coins: 150, price: 10 },
    { coins: 500, price: 20 },
    { coins: 1000, price: 35 },
  ];

const handlePurchaseCoin = (pkg) => {
  Swal.fire({
    title: `Are you sure?`,
    text: `You are about to purchase ${pkg.coins} coins!`,
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#347f77",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, purchase it!",
  }).then((result) => {
    if (result.isConfirmed) {
      const updateCoin = async () => {
        try {
          const response = await axios.patch(
            `${import.meta.env.VITE_SERVER_URL}/update-coin-value`,
            { email: user?.email, coin: pkg.coins }
          );
          if (response.data.modifiedCount > 0) {
            Swal.fire({
              position: "center",
              icon: "success",
              title: `${pkg.coins} coins added to your account!`,
              showConfirmButton: false,
              timer: 1500,
            });
            setCoins(response.data.coin)

            // post payment history
              // ✅ Now actually call and handle postPaymentHistory
            const postPaymentHistory = async () => {
              try {
                const res = await axios.post(
                  `${import.meta.env.VITE_SERVER_URL}/payment-history`,
                  {
                    email: user.email,
                    coins: pkg.coins,
                    price: pkg.price,
                    date: new Date().toLocaleDateString(),
                    time: new Date().toLocaleTimeString(),
                  }
                );
                console.log("Payment history saved:", res.data);
              } catch (error) {
                console.error("Error saving payment history:", error);
              }
            };
            await postPaymentHistory();


          }
        } catch (error) {
          console.log("error when update coin value", error);
        }
      };

      updateCoin();
    }
  });
};

  return (
    <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      {packages.map((pkg) => (
        <div
          key={pkg.coins}
          className="card w-full bg-base-100 shadow-md border border-base-200"
        >
          <div className="card-body items-center text-center space-y-4">
            <FaCoins className="text-4xl text-[#144d48]" />
            <h2 className="text-3xl font-bold">{pkg.coins} Coins</h2>
            <p className="text-xl font-semibold text-[#144d48]">${pkg.price}</p>
            <button
              onClick={() => handlePurchaseCoin(pkg)}
              className="btn bg-[#347f77] text-white  w-full"
            >
              Purchase Coin
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashPurchaseCoin;
