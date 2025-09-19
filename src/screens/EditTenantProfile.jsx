import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { BASEURL } from "../constants";
import { toast, Bounce } from "react-toastify";

const EditTenantProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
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
    employementIn: "",
    officeAddress: "",
    permanentAddress: "",
    photo: "",
    status: false,
  });

  // ✅ Fetch tenant details
  useEffect(() => {
    const fetchTenant = async () => {
      try {
        const res = await axios.get(`${BASEURL}9491/api/v1/tenants/${id}`);
        // ✅ Merge defaults with response so no fields go missing
        setFormData((prev) => ({ ...prev, ...res.data }));
      } catch (error) {
        console.error(error);
        toast.error("Failed to load tenant details!", { transition: Bounce });
      }
    };
    fetchTenant();
  }, [id]);

  // Handle input change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`${BASEURL}9491/api/v1/tenants/${id}`, formData, {
        headers: { "Content-Type": "application/json" },
      });
      toast.success("Tenant updated successfully!", { transition: Bounce });
      navigate(`/tenants/${id}`);
    } catch (error) {
      console.error(error);
      toast.error("Failed to update tenant!", { transition: Bounce });
    }
  };

  return (
    <>
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Edit Tenant</h1>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded-xl shadow-md"
      >
        {/* Full Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Full Name
          </label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Father's Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Father&apos;s Name
          </label>
          <input
            type="text"
            name="fathersName"
            value={formData.fathersName}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Age */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Age</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Date of Birth */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Date of Birth
          </label>
          <input
            type="date"
            name="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Blood Group */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Blood Group
          </label>
          <input
            type="text"
            name="bloodGroup"
            value={formData.bloodGroup}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Room No */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Room No
          </label>
          <input
            type="number"
            name="roomNo"
            value={formData.roomNo}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Mobile */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Mobile
          </label>
          <input
            type="text"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Date of Joining */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Date of Joining
          </label>
          <input
            type="date"
            name="dateOfJoining"
            value={formData.dateOfJoining}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Rent */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Rent Per Month
          </label>
          <input
            type="number"
            name="rentPerMonth"
            value={formData.rentPerMonth}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Education Qualification */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Education Qualification
          </label>
          <input
            type="text"
            name="educationQualification"
            value={formData.educationQualification}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Employment In */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Employment In
          </label>
          <input
            type="text"
            name="employementIn"
            value={formData.employementIn}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Office Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Office Address
          </label>
          <textarea
            name="officeAddress"
            value={formData.officeAddress}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Permanent Address */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Permanent Address
          </label>
          <textarea
            name="permanentAddress"
            value={formData.permanentAddress}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
        </div>

        {/* Photo */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Photo (URL)
          </label>
          <input
            type="text"
            name="photo"
            value={formData.photo}
            onChange={handleChange}
            className="mt-1 w-full border rounded-lg px-3 py-2"
          />
          {/* ✅ Preview image */}
          {formData.photo && (
            <img
              src={formData.photo}
              alt="Tenant"
              className="mt-2 w-24 h-24 rounded-lg object-cover border"
            />
          )}
        </div>

        {/* Status */}
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="status"
            checked={formData.status}
            onChange={handleChange}
          />
          <label className="text-sm font-medium text-gray-700">Active</label>
        </div>

        {/* ✅ Fixed Action Buttons */}
        <div className="md:col-span-2 flex justify-end gap-4 mt-8">
          <button
            type="button"
            onClick={() => navigate(`/tenants/${id}`)} // ✅ Fixed
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-2xl shadow-md transition"
          >
            Go Back
          </button>
          <button
            type="submit"
            className="px-6 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-2xl shadow-md transition"
          >
            Save Changes
          </button>
        </div>
      </form>
    </>
  );
};

export default EditTenantProfile;
