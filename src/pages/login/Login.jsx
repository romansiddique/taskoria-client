import React, { useEffect, useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";
import { Link, useNavigate } from "react-router";
import useAuth from "../../hooks/auth/useAuth";
import toast from "react-hot-toast";

const Login = () => {
  // title
        useEffect(() => {
          document.title = "Taskoria Login";
        }, []);
  const { logIn, googleSignIn } = useAuth(); // using logIn
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    try {
      await logIn(email, password);
      toast.success("Login successful!");
      form.reset();
      navigate('/dashboard')
    } catch (error) {
      console.error(error);
      toast.error(error.message);
    }
  };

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
    <div className="flex items-center justify-center p-4">
      <div className="bg-white shadow-sm rounded-lg p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-[#144d48]">
          Login
        </h2>

        <form onSubmit={handleLogin} className="space-y-4">
          {/* Email */}
          <div>
            <label className="label">
              <span className="label-text font-semibold text-black">Email</span>
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              className="input input-bordered w-full"
              required
            />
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
                name="password"
                placeholder="Enter your password"
                className="w-full outline-none"
                required
              />
              <span
                onClick={() => setShowPassword(!showPassword)}
                className="cursor-pointer text-xl text-gray-600"
              >
                {showPassword ? <AiOutlineEyeInvisible /> : <AiOutlineEye />}
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="btn bg-[#347f77] hover:bg-[#144d48] text-white w-full"
          >
            Login
          </button>
        </form>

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

        <div className="mt-4 text-center">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-[#144d48] font-semibold border-b-2 border-[#144d48]"
          >
            Register
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
