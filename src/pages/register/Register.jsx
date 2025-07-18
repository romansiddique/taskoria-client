import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link, useNavigate } from "react-router";
import useAuth from "../../hooks/auth/useAuth";
import toast from "react-hot-toast";

const Register = () => {
  const {createUser, updateUser, setUser, googleSignIn} = useAuth()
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


  const onSubmit = async(data) => {
    console.log(data);
    try {
      const result = await createUser(data.email, data.password)
      if (result.user) {
        console.log('user created successfully', result);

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
        
        toast.success('Registration Success')
        reset()
        navigate('/dashboard')
      }
    } catch (error) {
      toast.error('Registration Failed', error.message)
    }
  };

  // continue with google
  const handleGoogleSignIn = async () => {
    try {
      await googleSignIn();
      toast.success("Logged in with Google!");
      navigate('/dashboard')
    } catch (error) {
      console.error(error);
      toast.error(error.message);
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

        {/* continue with google */}
        <div className="my-4 text-center">or</div>

        {/* Google */}
        <button
          onClick={handleGoogleSignIn}
          className="btn bg-white text-black border-2 border-[#347f77] w-full"
        >
          <svg
            aria-label="Google logo"
            width="16"
            height="16"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
          >
            <g>
              <path d="m0 0H512V512H0" fill="#fff"></path>
              <path
                fill="#34a853"
                d="M153 292c30 82 118 95 171 60h62v48A192 192 0 0190 341"
              ></path>
              <path
                fill="#4285f4"
                d="m386 400a140 175 0 0053-179H260v74h102q-7 37-38 57"
              ></path>
              <path
                fill="#fbbc02"
                d="m90 341a208 200 0 010-171l63 49q-12 37 0 73"
              ></path>
              <path
                fill="#ea4335"
                d="m153 219c22-69 116-109 179-50l55-54c-78-75-230-72-297 55"
              ></path>
            </g>
          </svg>
          Login with Google
        </button>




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
