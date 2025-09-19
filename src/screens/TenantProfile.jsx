import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { BASEURL } from "../constants";
import { toast, Bounce } from "react-toastify";
import logo from "../assets/logo.png";

const TenantProfile = () => {
  const { id } = useParams();
  const [tenant, setTenant] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchTenant = async () => {
      try {
        const res = await axios.get(`${BASEURL}9491/api/v1/tenants/${id}`);
        setTenant(res.data);
      } catch (error) {
        console.error(error);
        toast.error("Failed to load tenant profile!", { transition: Bounce });
      }
    };

    fetchTenant();
  }, [id]);

  if (!tenant) {
    return (
      <div className="p-6 flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <>
      {/* Profile Card */}
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-6">
        <div className="flex flex-col md:flex-row items-center gap-6">
          {/* Photo */}
          <img
            src={logo}
            alt={tenant.fullName}
            className="w-32 h-32 rounded-full object-cover border-4 border-indigo-500 shadow-md"
          />

          {/* Basic Info */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-800">
              {tenant.fullName}
            </h1>
            <p className="text-gray-600">
              Father’s Name: {tenant.fathersName || "-"}
            </p>
            <p className="text-sm text-gray-500 mt-1">
              Status:{" "}
              <span
                className={`font-semibold px-2 py-1 rounded ${
                  tenant.status
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {tenant.status ? "Active" : "Inactive"}
              </span>
            </p>
          </div>
        </div>

        {/* Details Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6 text-gray-700">
          <div>
            <p>
              <strong>Age:</strong> {tenant.age || "-"}
            </p>
            <p>
              <strong>Date of Birth:</strong> {tenant.dateOfBirth || "-"}
            </p>
            <p>
              <strong>Blood Group:</strong> {tenant.bloodGroup || "-"}
            </p>
            <p>
              <strong>Room No:</strong> {tenant.roomNo || "-"}
            </p>
            <p>
              <strong>Rent Per Month:</strong>{" "}
              {tenant.rentPerMonth ? `₹${tenant.rentPerMonth}` : "-"}
            </p>
          </div>

          <div>
            <p>
              <strong>Email:</strong> {tenant.email || "-"}
            </p>
            <p>
              <strong>Mobile:</strong> {tenant.mobile || "-"}
            </p>
            <p>
              <strong>Date of Joining:</strong> {tenant.dateOfJoining || "-"}
            </p>
            <p>
              <strong>Education Qualification:</strong>{" "}
              {tenant.educationQualification || "-"}
            </p>
            <p>
              <strong>Employment In:</strong> {tenant.employementIn || "-"}
            </p>
          </div>
        </div>

        {/* Address Section */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            Addresses
          </h2>
          <p>
            <strong>Office Address:</strong> {tenant.officeAddress || "-"}
          </p>
          <p>
            <strong>Permanent Address:</strong> {tenant.permanentAddress || "-"}
          </p>
        </div>

        {/* Edit Button */}
        <div className="mt-8 flex justify-between gap-4">
          <button
            onClick={() => navigate("/alltenants")}
            className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-2xl shadow-md transition"
          >
            Go Back
          </button>

          <button
            onClick={() => navigate(`/editprofile/${tenant.id || tenant._id}`)}
            className="flex-1 py-3 bg-green-600 hover:bg-green-700 text-white font-medium rounded-2xl shadow-md transition"
          >
            Edit Tenant
          </button>
        </div>
      </div>
    </>
  );
};

export default TenantProfile;
