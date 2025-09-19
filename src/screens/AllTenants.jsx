import React, { useEffect, useState } from "react";
import axios from "axios";
import { BASEURL } from "../constants";
import { toast, Bounce } from "react-toastify";
import { FaTrash } from "react-icons/fa";
import logo from "../assets/logo.png";
import { useNavigate } from "react-router-dom";

const AllTenants = () => {
  const [tenants, setTenants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  // Fetch tenants from backend
  useEffect(() => {
    const fetchTenants = async () => {
      try {
        const res = await axios.get(`${BASEURL}9491/api/v1/tenants`);
        setTenants(res.data || []);
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch tenants!", { transition: Bounce });
      } finally {
        setLoading(false);
      }
    };

    fetchTenants();
  }, []);

  // Filter tenants by name, mobile, or email
  const filteredTenants = tenants.filter((tenant) => {
    const searchTerm = search.toLowerCase();
    return (
      tenant.fullName?.toLowerCase().includes(searchTerm) ||
      tenant.mobile?.includes(search) ||
      tenant.email?.toLowerCase().includes(searchTerm)
    );
  });

  // Handle delete
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this tenant?")) return;

    try {
      await axios.delete(`${BASEURL}9491/api/v1/tenants/${id}`);
      setTenants((prev) => prev.filter((tenant) => tenant.id !== id));
      toast.success("Tenant deleted successfully!", { transition: Bounce });
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete tenant!", { transition: Bounce });
    }
  };

  return (
    <>
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h1 className="text-3xl font-bold text-gray-800">All Tenants</h1>
        <input
          type="text"
          placeholder="🔍 Search by name, mobile, or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-80 rounded-lg border border-gray-300 px-4 py-2 shadow-sm focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
      </div>

      {/* Table Section */}
      {loading ? (
        <div className="flex justify-center items-center py-16">
          <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-indigo-600"></div>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white rounded-xl shadow-md">
          <table className="min-w-full border-collapse text-sm">
            {/* Table Head */}
            <thead className="bg-indigo-600 text-white sticky top-0 z-10">
              <tr>
                {[
                  "ID",
                  "Photo",
                  "Full Name",
                  "DOB",
                  "Room No",
                  "Mobile",
                  "Rent",
                  "Status",
                  "Actions",
                ].map((heading) => (
                  <th
                    key={heading}
                    className="px-4 py-3 text-left font-semibold whitespace-nowrap"
                  >
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {filteredTenants.length > 0 ? (
                filteredTenants.map((tenant) => (
                  <tr
                    key={tenant.id}
                    onClick={() =>
                      navigate(`/tenants/${tenant.id || tenant._id}`)
                    }
                    className="border-b last:border-none hover:bg-indigo-50 transition-colors cursor-pointer"
                  >
                    <td className="px-4 py-3">{tenant.id}</td>
                    <td className="px-4 py-3">
                      <img
                        src={logo}
                        alt={tenant.fullName}
                        className="w-10 h-10 rounded-full object-cover border"
                      />
                    </td>

                    <td className="px-4 py-3 font-medium">
                      {tenant.fullName || "-"}
                    </td>
                    <td className="px-4 py-3">{tenant.dateOfBirth || "-"}</td>
                    <td className="px-4 py-3">{tenant.roomNo || "-"}</td>
                    <td className="px-4 py-3">{tenant.mobile || "-"}</td>
                    <td className="px-4 py-3">
                      {tenant.rentPerMonth ? `₹${tenant.rentPerMonth}` : "-"}
                    </td>
                    <td className="px-4 py-3">
                      {tenant.status === true || tenant.status === "true" ? (
                        <span className="px-2 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full">
                          Active
                        </span>
                      ) : (
                        <span className="px-2 py-1 text-xs font-semibold text-red-700 bg-red-100 rounded-full">
                          Inactive
                        </span>
                      )}
                    </td>

                    <td className="px-4 py-3 flex gap-2">
                      {/* Delete button */}
                      <button
                        onClick={() => handleDelete(tenant.id)}
                        className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-md text-sm transition"
                      >
                        <FaTrash /> Checkout
                      </button>

                      {/* Checkout button */}
                      {/* <button
                        onClick={() => handleCheckout(tenant.id)}
                        className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md text-sm transition"
                      >
                        <FaShoppingCart /> Checkout
                      </button> */}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="9"
                    className="text-center py-6 text-gray-500 italic"
                  >
                    No tenants found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};

export default AllTenants;
