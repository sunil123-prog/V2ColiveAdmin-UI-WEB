import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer, Bounce } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { BASEURL } from "../constants";

const Remind = () => {
  const [tenants, setTenants] = useState([]);
  const [selectedTenant, setSelectedTenant] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch tenants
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

  const handleSendReminder = async (e) => {
    e.preventDefault();
    if (!selectedTenant || !message) {
      toast.error("Please select tenant and enter a message", { transition: Bounce });
      return;
    }

    setLoading(true);
    try {
      // Assuming API endpoint for sending reminder
      await axios.post(`${BASEURL}9491/api/v1/reminders`, {
        tenantId: selectedTenant,
        message,
      });
      toast.success("Reminder sent successfully!", { transition: Bounce });
      setSelectedTenant("");
      setMessage("");
    } catch (error) {
      console.error(error);
      toast.error("Failed to send reminder", { transition: Bounce });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">Send Reminder</h1>

      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-6">
        <form onSubmit={handleSendReminder} className="space-y-4">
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

          {/* Reminder Message */}
          <div>
            <label className="block mb-1 font-medium text-gray-700">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Enter reminder message"
              rows={4}
              required
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            ></textarea>
          </div>

          {/* Send Reminder Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mx-auto"></div>
            ) : (
              "Send Reminder"
            )}
          </button>
        </form>
      </div>

      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
};

export default Remind;
