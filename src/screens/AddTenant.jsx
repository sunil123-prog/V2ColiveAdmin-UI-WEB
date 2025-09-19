import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch } from "react-redux";
import { registerUser } from "../redux/slices/authSlice";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";
import { motion } from "framer-motion";
import { BASEURL } from "../constants";

const AddTenant = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [registerForm, setRegisterForm] = useState({
    fullName: "",
    fathersName: "",
    age: "",
    dateOfBirth: "",
    bloodGroup: "",
    roomNo: "",
    mobile: "",
    email: "",
    dateOfJoining: "",
    rentPerMonth: "",
    educationQualification: "",
    employmentIn: "",
    officeAddress: "",
    permanentAddress: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const onChangeRegister = (e) => {
    const { name, value } = e.target;
    setRegisterForm((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    for (const [key, value] of Object.entries(registerForm)) {
      if (!value && key !== "roomNo" && key !== "rentPerMonth") {
        return `${key.replace(/([A-Z])/g, " $1")} is required`;
      }
    }
    if (!/^[0-9]{10}$/.test(registerForm.mobile))
      return "Enter a valid 10-digit mobile number";
    if (!/^\S+@\S+\.\S+$/.test(registerForm.email))
      return "Enter a valid email address";
    if (registerForm.password.length < 6)
      return "Password must be at least 6 characters";
    if (registerForm.password !== registerForm.confirmPassword)
      return "Passwords do not match";

    return null;
  };

  const onSubmitRegister = async (e) => {
    e.preventDefault();
    const error = validateForm();
    if (error) {
      toast.error(error, { transition: Bounce });
      return;
    }

    setLoading(true);
    try {
      const res = await axios.post(
        `${BASEURL}9491/api/v1/tenants/register`,
        registerForm,
        { headers: { "Content-Type": "application/json" } }
      );
      dispatch(registerUser(res.data));
      toast.success("Registration Successful!", { transition: Bounce });
      setTimeout(() => navigate("/"), 1000);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "User already exists!",
        { transition: Bounce }
      );
    } finally {
      setLoading(false);
    }
  };

  // Motion variants
  const cardMotion = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <div className="min-h-screen p-6 bg-gray-50 flex justify-center items-start">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={cardMotion}
        className="w-full max-w-3xl bg-white rounded-xl shadow-md p-8 space-y-6"
      >
        <h2 className="text-2xl font-bold text-gray-800 text-center">Register Tenant</h2>

        <form onSubmit={onSubmitRegister} className="space-y-4 overflow-auto max-h-[80vh]">
          {/* Example Input */}
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-gray-700 mb-1">Full Name</label>
              <input
                type="text"
                name="fullName"
                value={registerForm.fullName}
                onChange={onChangeRegister}
                placeholder="Enter full name"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div className="flex-1">
              <label className="block text-gray-700 mb-1">Father's Name</label>
              <input
                type="text"
                name="fathersName"
                value={registerForm.fathersName}
                onChange={onChangeRegister}
                placeholder="Enter father's name"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Other Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-1">Age</label>
              <input
                type="number"
                name="age"
                value={registerForm.age}
                onChange={onChangeRegister}
                placeholder="Enter age"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Date of Birth</label>
              <input
                type="date"
                name="dateOfBirth"
                value={registerForm.dateOfBirth}
                onChange={onChangeRegister}
                max="9999-12-31"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Blood Group</label>
              <input
                type="text"
                name="bloodGroup"
                value={registerForm.bloodGroup}
                onChange={onChangeRegister}
                placeholder="Enter blood group"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Mobile</label>
              <input
                type="text"
                name="mobile"
                value={registerForm.mobile}
                onChange={onChangeRegister}
                placeholder="Enter mobile number"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={registerForm.email}
                onChange={onChangeRegister}
                placeholder="Enter email"
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Room No</label>
              <input
                type="text"
                name="roomNo"
                value={registerForm.roomNo}
                onChange={onChangeRegister}
                placeholder="Enter room number"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-100 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Rent</label>
              <input
                type="number"
                name="rentPerMonth"
                value={registerForm.rentPerMonth}
                onChange={onChangeRegister}
                placeholder="Enter rent"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 bg-gray-100 cursor-not-allowed"
              />
            </div>
          </div>

          {/* Password Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 mb-1">Password</label>
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={registerForm.password}
                  onChange={onChangeRegister}
                  placeholder="Enter password"
                  required
                  className="flex-1 px-4 py-2 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="px-3 text-gray-600"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-gray-700 mb-1">Confirm Password</label>
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <input
                  type={showConfirm ? "text" : "password"}
                  name="confirmPassword"
                  value={registerForm.confirmPassword}
                  onChange={onChangeRegister}
                  placeholder="Confirm password"
                  required
                  className="flex-1 px-4 py-2 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="px-3 text-gray-600"
                >
                  {showConfirm ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold transition"
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>
{/* 
        <p className="text-center text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-indigo-600 font-medium">
            Login
          </Link>
        </p> */}

        <ToastContainer position="top-right" autoClose={3000} />
      </motion.div>
    </div>
  );
};

export default AddTenant;
