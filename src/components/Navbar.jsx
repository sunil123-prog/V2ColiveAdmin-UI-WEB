import React, { useState } from "react";
import { Menu, X, ChevronDown, LogIn, User, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../redux/slices/authSlice";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dropdown, setDropdown] = useState({
    tenant: false,
    room: false,
    more: false,
    profile: false,
  });

  const { loggedInUser } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
  };

  return (
    <div className="w-full">
      <nav className="flex items-center justify-between bg-indigo-600 px-6 py-4 shadow-md text-white">
        {/* Logo + Title */}
        <Link to='/'>
        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="logo"
            className="w-10 h-10 rounded-full"
            style={{ filter: "brightness(0) invert(1)" }}
          />
          <span className="text-xl font-bold">V2 Colive</span>
        </div>

        </Link>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {!loggedInUser ? (
            <Link to="/login">
              <button className="flex items-center rounded-full gap-1 bg-white text-indigo-600 px-4 py-2 shadow hover:bg-indigo-100">
                <LogIn size={18} />
                Login
              </button>
            </Link>
          ) : (
            <div className="relative">
              <button
                onClick={() =>
                  setDropdown((prev) => ({ ...prev, profile: !prev.profile }))
                }
                className="flex items-center gap-2 rounded-full bg-white text-indigo-600 px-4 py-2 shadow hover:bg-indigo-100"
              >
                <User size={18} />
                {loggedInUser.fullName || "Profile"}
                <ChevronDown size={16} />
              </button>

              {dropdown.profile && (
                <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg text-gray-700">
                  <Link
                    to="/adminprofile"
                    className="block px-4 py-2 hover:bg-indigo-100"
                  >
                    Admin Profile
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-indigo-100 flex items-center gap-2"
                  >
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Sidebar Toggle */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-md hover:bg-indigo-500"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out z-50`}
      >
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-indigo-600">V2 Colive</h2>
        </div>
        <ul className="p-4 space-y-2">
          <li>
            <a
              href="/"
              className="block px-4 py-2 rounded hover:bg-indigo-100 text-gray-700"
            >
              Dashboard
            </a>
          </li>

          {/* Tenant Dropdown */}
          <li>
            <button
              className="flex justify-between items-center w-full px-4 py-2 rounded hover:bg-indigo-100 text-gray-700"
              onClick={() =>
                setDropdown((prev) => ({ ...prev, tenant: !prev.tenant }))
              }
            >
              Tenant List <ChevronDown size={18} />
            </button>
            {dropdown.tenant && (
              <ul className="ml-6 mt-1 space-y-1">
                <li>
                  <a href="/alltenants" className="block px-3 py-1 text-sm text-gray-600">
                    All Tenants
                  </a>
                </li>
                <li>
                  <a href="/addtenant" className="block px-3 py-1 text-sm text-gray-600">
                    Add Tenant
                  </a>
                </li>
              </ul>
            )}
          </li>

          {/* Room Dropdown */}
          <li>
            <button
              className="flex justify-between items-center w-full px-4 py-2 rounded hover:bg-indigo-100 text-gray-700"
              onClick={() =>
                setDropdown((prev) => ({ ...prev, room: !prev.room }))
              }
            >
              Room Add <ChevronDown size={18} />
            </button>
            {dropdown.room && (
              <ul className="ml-6 mt-1 space-y-1">
                <li>
                  <a href="#" className="block px-3 py-1 text-sm text-gray-600">
                    Add New Room
                  </a>
                </li>
                <li>
                  <a href="#" className="block px-3 py-1 text-sm text-gray-600">
                    Room List
                  </a>
                </li>
              </ul>
            )}
          </li>

          {/* More Dropdown */}
          <li>
            <button
              className="flex justify-between items-center w-full px-4 py-2 rounded hover:bg-indigo-100 text-gray-700"
              onClick={() =>
                setDropdown((prev) => ({ ...prev, more: !prev.more }))
              }
            >
              More <ChevronDown size={18} />
            </button>
            {dropdown.more && (
              <ul className="ml-6 mt-1 space-y-1">
                <li>
                  <a href="#" className="block px-3 py-1 text-sm text-gray-600">
                    Reports
                  </a>
                </li>
                <li>
                  <a href="#" className="block px-3 py-1 text-sm text-gray-600">
                    Settings
                  </a>
                </li>
              </ul>
            )}
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
