import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import useAuth from "../../../../hooks/auth/useAuth";
import useCoins from "../../../../contex/useCoinContex";
import toast from "react-hot-toast";
import axios from "axios";

const DashWithdrawals = () => {
  // title
        useEffect(() => {
          document.title = "Dashboard | Withdrawals";
        }, []);
  const { user } = useAuth();
  const { coins} = useCoins();
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const coinToWithdraw = watch("withdrawal_coin");
  const calculatedAmount = coinToWithdraw ? (coinToWithdraw / 20).toFixed(2) : "";

  const onSubmit = async (data) => {
  try {
    const withdrawalData = {
      email: user?.email,
      withdrawal_coin: parseInt(data.withdrawal_coin),
      withdrawal_amount: parseFloat((data.withdrawal_coin / 20).toFixed(2)), // 20 coin = 1 dollar
      payment_system: data.payment_system,
      account_number: data.account_number,
      status: 'pending',
      request_date: new Date().toLocaleDateString(),
      request_time: new Date().toLocaleTimeString()
    };

    const response = await axios.post(`${import.meta.env.VITE_SERVER_URL}/withdraw-amount`, withdrawalData);

    if (response.data?.insertedId) {
      toast.success("Withdrawal request submitted successfully!");
      reset(); // reset the form
    } else {
      toast.error("Something went wrong. Please try again.");
    }

  } catch (error) {
    console.error(error);
    toast.error("Failed to submit withdrawal request.");
  }
};

  return (
    <div className="flex items-center justify-center p-5">
      <div className="bg-white shadow-sm rounded-lg p-8 w-full max-w-3xl">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#144d48]">
          Withdrawal Request
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Total Coins and Withdrawal Value */}
          <div className="md:col-span-2">
            <p className="text-sm text-gray-600 mb-1">
              <span className="font-semibold text-black">Total Coins:</span> {coins} Coins
            </p>
            <p className="text-sm text-gray-600">
              <span className="font-semibold text-black">Withdrawal Amount:</span> ${(coins / 20).toFixed(2)}
            </p>
          </div>

          {/* Coin to Withdraw */}
          <div>
            <label className="label">
              <span className="label-text font-semibold text-black">Coin to Withdraw</span>
            </label>
            <input
              type="number"
              min={20}
              {...register("withdrawal_coin", {
                required: "Coin amount is required",
                min: { value: 20, message: "Minimum 20 coins required" },
                max: { value: coins, message: "Cannot exceed your total coins" },
              })}
              placeholder="Enter coin amount"
              className="input input-bordered w-full"
            />
            {errors.withdrawal_coin && (
              <p className="text-red-500 text-sm mt-1">{errors.withdrawal_coin.message}</p>
            )}
          </div>

          {/* Withdraw Amount */}
          <div>
            <label className="label">
              <span className="label-text font-semibold text-black">Withdraw Amount ($)</span>
            </label>
            <input
              type="text"
              value={calculatedAmount}
              disabled
              className="input input-bordered w-full bg-gray-100 cursor-not-allowed"
              placeholder="$0.00"
            />
          </div>

          {/* Payment System */}
          <div className="md:col-span-2">
            <label className="label">
              <span className="label-text font-semibold text-black">Payment System</span>
            </label>
            <select
              {...register("payment_system", { required: "Payment system is required" })}
              className="select select-bordered w-full"
              defaultValue=""
            >
              <option value="" disabled>Select a payment method</option>
              <option value="bkash">Bkash</option>
              <option value="rocket">Rocket</option>
              <option value="nagad">Nagad</option>
              <option value="upay">Upay</option>
              <option value="other">Other</option>
            </select>
            {errors.payment_system && (
              <p className="text-red-500 text-sm mt-1">{errors.payment_system.message}</p>
            )}
          </div>

          {/* Account Number */}
          <div className="md:col-span-2">
            <label className="label">
              <span className="label-text font-semibold text-black">Account Number</span>
            </label>
            <input
              type="text"
              {...register("account_number", { required: "Account number is required" })}
              placeholder="Enter account number"
              className="input input-bordered w-full"
            />
            {errors.account_number && (
              <p className="text-red-500 text-sm mt-1">{errors.account_number.message}</p>
            )}
          </div>

          {/* Withdraw Button or Message */}
          <div className="md:col-span-2">
            <button
                type="submit"
                className="btn bg-[#347f77] hover:bg-[#144d48] text-white w-full"
              >
                Withdraw
              </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default DashWithdrawals;
