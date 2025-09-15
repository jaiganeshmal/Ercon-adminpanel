import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Heading = ({ text }) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("✅ Logged out successfully!");
    navigate("/login");
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="w-full py-3 px-6 border-2 border-blue-300 rounded-md flex justify-between items-center bg-white shadow-md">
      <h1 className="text-2xl font-bold text-blue-600">
        Welcome {text} Page
      </h1>

      {/* User Button with Dropdown */}
      <div className="relative" ref={dropdownRef}>
        <button
          onClick={() => setOpen(!open)}
          className="bg-blue-600 p-3 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors duration-300"
        >
          <svg
            className="w-4 h-4 text-white ml-1"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        {/* Dropdown Menu */}
        {open && (
          <div className="absolute right-0 mt-2 w-44 bg-white rounded-lg shadow-lg z-50">
            <div className="flex flex-col py-2">
              <p
                onClick={() => navigate("/login")}
                className="px-4 py-2 text-blue-600 font-semibold cursor-pointer hover:bg-blue-50 hover:text-blue-800 rounded-md transition-colors duration-200"
              >
                Login
              </p>
              <p
                onClick={handleLogout}
                className="px-4 py-2 text-blue-600 font-semibold cursor-pointer hover:bg-blue-50 hover:text-blue-800 rounded-md transition-colors duration-200"
              >
                Logout
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Heading;
