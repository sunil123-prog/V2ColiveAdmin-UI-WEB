import React, { useState } from "react";
import { loggedInUser } from "../redux/slices/authSlice";
import axios from "axios";
import { BASEURL } from "../constants";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { toast, Bounce } from "react-toastify";

const Login = () => {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await axios.post(
        `${BASEURL}9491/api/v1/tenants/login`,
        loginData,
        { headers: { "Content-Type": "application/json" } }
      );

      dispatch(loggedInUser(res.data));
      localStorage.setItem("user", JSON.stringify(res.data));

      toast.success("Login Successful!...", {
        position: "top-right",
        autoClose: 2000,
        theme: "colored",
        transition: Bounce,
      });

      setTimeout(() => navigate("/"), 1000);
    } catch (error) {
      if (error.code === "ERR_NETWORK") {
        toast.error("Backend not reachable. Check server!", {
          position: "top-right",
          autoClose: 2000,
          theme: "colored",
          transition: Bounce,
        });
      } else {
        toast.error(error.response?.data?.message || "Login failed!", {
          position: "top-right",
          autoClose: 2000,
          theme: "colored",
          transition: Bounce,
        });
      }
      console.error("Login error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Sign in to your account
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email address"
            className="w-full rounded-full px-5 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            value={loginData.email}
            onChange={handleChange}
            required
          />

          {/* Password */}
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              name="password"
              placeholder="Password"
              className="w-full rounded-full px-5 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              value={loginData.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              onClick={() => setShow((prev) => !prev)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-indigo-600"
            >
              {show ? "Hide" : "Show"}
            </button>
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center space-x-2">
              <input
                type="checkbox"
                className="rounded text-indigo-600 focus:ring-indigo-500"
              />
              <span>Remember me</span>
            </label>
            <a href="/forgotpassword" className="text-indigo-600 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-indigo-600 text-white py-3 font-medium hover:bg-indigo-700 disabled:opacity-60 transition"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
