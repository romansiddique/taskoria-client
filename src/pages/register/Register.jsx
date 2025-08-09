import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link, useNavigate } from "react-router";
import useAuth from "../../hooks/auth/useAuth";
import toast from "react-hot-toast";
import axios from "axios";

const Register = () => {
  // title
          useEffect(() => {
            document.title = "Taskoria Register";
          }, []);
  const {createUser, updateUser, setUser} = useAuth()
  const navigate = useNavigate()


  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [showPassword, setShowPassword] = useState(false);
  const [emailFocus, setEmailFocus] = useState(false);
  const [passwordFocus, setPasswordFocus] = useState(false);

  const saveToCoinInDB = async(email, role, name, photoURL)=>{
    //start post coin in database
        let coin = 0;
        if (role === "worker") {
          coin = 10;
        }
        else if (role === "buyer") {
          coin = 50
        }

        // post data
        try {
          await axios.post(`${import.meta.env.VITE_SERVER_URL}/coins`, {
            email,
            role,
            coin,
            name,
            photoURL
          })
          console.log('data successfully add in database from register.jsx');
        } catch (dbError) {
          toast.error("failed to save data in database", dbError.message)
        }
        // end post coin in database
  }

  const onSubmit = async(data) => {
    // console.log(data);
    try {
      const result = await createUser(data.email, data.password)
      if (result.user) {
        // console.log('user created successfully', result);

        // update user
        try {
          await updateUser({
            displayName: data.name,
            photoURL: data.photoURL
          })
          setUser({...result.user, displayName: data.name,
            photoURL: data.photoURL})
        }catch(updateError) {
          toast.error("profile update failed", updateError.message)
        }

        //start post coin in database
        saveToCoinInDB(data?.email, data?.role, data?.name, data?.photoURL)
        // end post coin in database
        
        toast.success('Registration Success')
        reset()

        setTimeout(() => {
          navigate('/dashboard')
        }, 2500)
        
      }
    } catch (error) {
      toast.error('Registration Failed', error.message)
    }
  };


  return (
    <div className="flex items-center justify-center p-5 overflow-hidden">
      <div className="bg-white shadow-sm rounded-lg p-8 w-full max-w-3xl">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#144d48]">
          Register Now
        </h2>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {/* Name */}
          <div>
            <label className="label">
              <span className="label-text font-semibold text-black">Name</span>
            </label>
            <input
              type="text"
              {...register("name", { required: "Name is required" })}
              placeholder="Enter your name"
              className="input input-bordered w-full"
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="label">
              <span className="label-text font-semibold text-black">Email</span>
            </label>
            <input
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email address",
                },
              })}
              placeholder="Enter your email"
              className="input input-bordered w-full"
              onFocus={() => setEmailFocus(true)}
              onBlur={() => setEmailFocus(false)}
            />
            {emailFocus && (
              <ul className="text-gray-500 text-sm mt-1 list-disc list-inside">
                <li>Must be a valid email address</li>
                <li>Example: example@mail.com</li>
              </ul>
            )}
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="label">
              <span className="label-text font-semibold text-black">
                Password
              </span>
            </label>
            <label className="input input-bordered flex items-center justify-between pr-4">
              <input
                type={showPassword ? "text" : "password"}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                  pattern: {
                    value: /^(?=.*[A-Z])(?=.*[0-9]).{6,}$/,
                    message:
                      "Must include at least one uppercase letter and one number",
                  },
                })}
                placeholder="Enter your password"
                className="w-full outline-none"
                onFocus={() => setPasswordFocus(true)}
                onBlur={() => setPasswordFocus(false)}
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer text-xl text-gray-600"
              >
                {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
              </span>
            </label>
            {passwordFocus && (
              <ul className="text-gray-500 text-sm mt-1 list-disc list-inside">
                <li>At least 6 characters</li>
                <li>Include one uppercase letter</li>
                <li>Include one number</li>
              </ul>
            )}
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Photo URL */}
          <div>
            <label className="label">
              <span className="label-text font-semibold text-black">
                Photo URL
              </span>
            </label>
            <input
              type="text"
              {...register("photoURL", { required: "Photo URL is required" })}
              placeholder="Enter your photo URL"
              className="input input-bordered w-full"
            />
            {errors.photoURL && (
              <p className="text-red-500 text-sm mt-1">
                {errors.photoURL.message}
              </p>
            )}
          </div>

          {/* Role Dropdown (full width) */}
          <div className="md:col-span-2">
            <label className="label">
              <span className="label-text font-semibold text-black">Role</span>
            </label>
            <select
              {...register("role", { required: "Role is required" })}
              className="select select-bordered w-full"
              defaultValue=""
            >
              <option value="" disabled>
                Select Role
              </option>
              <option value="worker">Worker</option>
              <option value="buyer">Buyer</option>
            </select>
            {errors.role && (
              <p className="text-red-500 text-sm mt-1">{errors.role.message}</p>
            )}
          </div>

          {/* Submit Button (full width) */}
          <div className="md:col-span-2">
            <button
              type="submit"
              className="btn bg-[#347f77] hover:bg-[#144d48] text-white w-full "
            >
              Register
            </button>
          </div>
        </form>

        <div className="mt-2">
          Do you have an account?{" "}
          <span className="border-b-2 text-[#144d48] border-[#144d48]">
            {" "}
            <Link to={"/login"}>Log in</Link>{" "}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Register;
