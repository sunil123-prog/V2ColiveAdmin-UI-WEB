import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BASEURL } from "../constants";

const GenerateBills = () => {
  const [tenants, setTenants] = useState([]);
  const [selectedTenant, setSelectedTenant] = useState("");
  const [month, setMonth] = useState("");
  const [rent, setRent] = useState("");
  const [utilities, setUtilities] = useState("");
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    const fetchTenants = async () => {
      try {
        const response = await axios.get(`${BASEURL}9491/api/v1/tenants`);
        const tenantData = Array.isArray(response.data)
          ? response.data
          : response.data?.data || [];
        setTenants(tenantData);
      } catch (error) {
        console.error("Error fetching tenants:", error);
      }
    };
    fetchTenants();
  }, []);

  const handleGenerateBill = async (e) => {
    e.preventDefault();
    if (!selectedTenant || !month || !rent) {
      toast.error("Please fill all required fields", { transition: Bounce });
      return;
    }

    setLoading(true);
    try {

      await axios.post(`${BASEURL}9491/api/v1/bills`, {
        tenantId: selectedTenant,
        month,
        rent,
        utilities,
      });
      toast.success("Bill generated successfully!", { transition: Bounce });

      setSelectedTenant("");
      setMonth("");
      setRent("");
      setUtilities("");
    } catch (error) {
      console.error(error);
      toast.error("❌ Failed to generate bill", { transition: Bounce });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Generate Bills</h1>

      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-6">
        <form onSubmit={handleGenerateBill} className="space-y-4">
          {/* Tenant Selection */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Select Tenant</label>
            <select
              value={selectedTenant}
              onChange={(e) => setSelectedTenant(e.target.value)}
              required
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
              <option value="">-- Select Tenant --</option>
              {tenants.map((tenant) => (
                <option key={tenant.id} value={tenant.id}>
                  {tenant.name} • Room {tenant.roomNo}
                </option>
              ))}
            </select>
          </div>

          {/* Month */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Month</label>
            <input
              type="month"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              required
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {/* Rent */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Rent (₹)</label>
            <input
              type="number"
              value={rent}
              onChange={(e) => setRent(e.target.value)}
              min="0"
              required
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {/* Utilities */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Utilities (₹)</label>
            <input
              type="number"
              value={utilities}
              onChange={(e) => setUtilities(e.target.value)}
              min="0"
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          {/* Generate Bill Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto"></div>
            ) : (
              "Generate Bill"
            )}
          </button>
        </form>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default GenerateBills;
