import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FaHome,
  FaMoneyBillWave,
  FaUserFriends,
  FaExclamationTriangle,
  FaUserPlus,
  FaDoorOpen,
  FaFileInvoice,
  FaBell,
  FaBuilding,
  FaSignOutAlt,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { BASEURL } from "../constants";

const Dashboard = () => {
  const [tenants, setTenants] = useState([]);
  const [rooms, setRooms] = useState([]);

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

  // Fetch rooms
  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const response = await axios.get(`${BASEURL}9493/api/v1/rooms/`);
        const roomData = Array.isArray(response.data)
          ? response.data
          : response.data?.data || [];
        setRooms(roomData);
      } catch (error) {
        console.error("Error fetching rooms:", error);
      }
    };
    fetchRooms();
  }, []);

  // Count active tenants
  const activeTenantsCount = Array.isArray(tenants)
    ? tenants.filter((tenant) => tenant.status === true).length
    : 0;

  const totalVacatesTenantsCount = Array.isArray(tenants)
    ? tenants.filter((tenant) => tenant.status === false).length
    : 0;

  // Count available rooms
  const availableRoomsCount = Array.isArray(rooms)
    ? rooms.filter((room) => room.available === true).length
    : 0;

  // Count occupied rooms
  const occupiedRoomsCount = Array.isArray(rooms)
    ? rooms.filter((room) => room.available === false).length
    : 0;

  // Whats app pending due

  // Add this function inside your Dashboard component
  const sendAllWhatsApp = () => {
    if (!tenants || tenants.length === 0) {
      alert("No tenants available to send messages.");
      return;
    }

    tenants.forEach((tenant) => {
      if (!tenant.phone) return; // skip if no phone number

      // Construct WhatsApp URL
      const message = `Hello ${tenant.name}, this is a reminder for your pending dues.`;
      const whatsappUrl = `https://wa.me/${
        tenant.phone
      }?text=${encodeURIComponent(message)}`;

      // Open WhatsApp in a new tab
      window.open(whatsappUrl, "_blank");
    });

    alert("WhatsApp messages opened for all tenants!");
  };
  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      {/* First Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Total Tenants */}
        <div className="bg-white shadow rounded-2xl p-4 flex items-center">
          <div className="bg-blue-600 w-14 h-14 rounded-full flex items-center justify-center">
            <FaUserFriends size={28} className="text-white" />
          </div>
          <div className="ml-3 text-left">
            <h6 className="text-gray-500">Total Tenants</h6>
            <h4 className="text-xl font-bold">{activeTenantsCount}</h4>
          </div>
        </div>

        {/* Collected */}
        <div className="bg-white shadow rounded-2xl p-4 flex items-center">
          <div className="bg-green-600 w-14 h-14 rounded-full flex items-center justify-center">
            <FaMoneyBillWave size={28} className="text-white" />
          </div>
          <div className="ml-3 text-left">
            <h6 className="text-gray-500">Collected (Aug)</h6>
            <h4 className="text-xl font-bold">₹45,000</h4>
          </div>
        </div>

        {/* Pending */}
        <div className="bg-white shadow rounded-2xl p-4 flex items-center">
          <div className="bg-yellow-500 w-14 h-14 rounded-full flex items-center justify-center">
            <FaExclamationTriangle size={28} className="text-white" />
          </div>
          <div className="ml-3 text-left">
            <h6 className="text-gray-500">Pending (Aug)</h6>
            <h4 className="text-xl font-bold">₹10,000</h4>
          </div>
        </div>
      </div>
      {/* Second Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Total Rooms Available */}
        <div className="bg-white shadow rounded-2xl p-4 flex items-center">
          <div className="bg-sky-500 w-14 h-14 rounded-full flex items-center justify-center">
            <FaBuilding size={28} className="text-white" />
          </div>
          <div className="ml-3 text-left">
            <h6 className="text-gray-500">Total Rooms Available</h6>
            <h4 className="text-xl font-bold">{availableRoomsCount}</h4>
          </div>
        </div>

        {/* Occupied Rooms */}
        <div className="bg-white shadow rounded-2xl p-4 flex items-center">
          <div className="bg-green-600 w-14 h-14 rounded-full flex items-center justify-center">
            <FaHome size={28} className="text-white" />
          </div>
          <div className="ml-3 text-left">
            <h6 className="text-gray-500">Occupied Rooms</h6>
            <h4 className="text-xl font-bold">{occupiedRoomsCount}</h4>
          </div>
        </div>

        {/* Total Vacates (This Month) */}
        <div className="bg-white shadow rounded-2xl p-4 flex items-center">
          <div className="bg-red-600 w-14 h-14 rounded-full flex items-center justify-center">
            <FaSignOutAlt size={28} className="text-white" />
          </div>
          <div className="ml-3 text-left">
            <h6 className="text-gray-500">Total Vacates (This Month)</h6>
            {/* Example static value; can be calculated dynamically if API provides */}
            <h4 className="text-xl font-bold">{totalVacatesTenantsCount}</h4>
          </div>
        </div>
      </div>
      {/* Buttons Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6 text-center">
        <Link to="/addtenant">
          <button className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full shadow hover:bg-blue-700">
            <FaUserPlus /> Add Tenant
          </button>
        </Link>
        <Link to="/addroom">
          <button className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full shadow hover:bg-blue-700">
            <FaDoorOpen /> Add Room
          </button>
        </Link>
        <Link to="/generatebills">
          <button className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full shadow hover:bg-blue-700">
            <FaFileInvoice /> Generate Bills
          </button>
        </Link>
        <Link to="/remind">
          <button className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full shadow hover:bg-blue-700">
            <FaBell /> Remind
          </button>
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Pending Dues */}
        <div className="bg-white shadow-sm p-4 rounded-[25px] flex flex-col">
          <div className="flex justify-between mb-3">
            <strong>Pending Dues</strong>
            <span>Aug 2025</span>
          </div>
          <ul className="divide-y">
            <li className="flex justify-between py-2">
              <span>
                <strong>John Doe</strong> • Room 101 <br />
                <small className="text-gray-500">Due 05 Aug</small>
              </span>
              <strong>₹5,500</strong>
            </li>
            <li className="flex justify-between py-2">
              <span>
                <strong>Aisha Khan</strong> • Room 203 <br />
                <small className="text-gray-500">Due 05 Aug</small>
              </span>
              <strong>₹5,000</strong>
            </li>
            <li className="flex justify-between py-2">
              <span>
                <strong>Rahul M</strong> • Room 115 <br />
                <small className="text-gray-500">Due 06 Aug</small>
              </span>
              <strong>₹6,200</strong>
            </li>
          </ul>
          <button
            onClick={sendAllWhatsApp}
            className="mt-4 w-full bg-green-600 text-white py-2 rounded-full hover:bg-green-700"
          >
            Send All via WhatsApp
          </button>
        </div>

        {/* Recent Receipts */}
        <div className="bg-white shadow-sm p-4 rounded-[25px] flex flex-col">
          <div className="flex justify-between mb-3">
            <strong>Recent Receipts</strong>
            <span>Last 7 days</span>
          </div>
          <ul className="divide-y">
            <li className="flex justify-between py-2">
              <span>
                <strong>Priya R</strong> <br />
                <small className="text-gray-500">RCPT-128 • 04 Aug</small>
              </span>
              <strong className="text-green-600">₹5,000</strong>
            </li>
            <li className="flex justify-between py-2">
              <span>
                <strong>John Doe</strong> <br />
                <small className="text-gray-500">RCPT-127 • 05 Aug</small>
              </span>
              <strong className="text-green-600">₹5,500</strong>
            </li>
            <li className="flex justify-between py-2">
              <span>
                <strong>Mehul P</strong> <br />
                <small className="text-gray-500">RCPT-126 • 03 Aug</small>
              </span>
              <strong className="text-green-600">₹4,800</strong>
            </li>
          </ul>
          <button className="mt-4 w-full border border-blue-600 text-blue-600 py-2 rounded-full hover:bg-blue-50">
            View All Receipts
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
