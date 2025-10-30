import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebase";

export default function Navbar({ user }) {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const navLinkClasses = ({ isActive }) =>
    `px-3 py-1 rounded-md font-medium transition ${
      isActive
        ? "bg-white text-blue-600 shadow-sm"
        : "text-white hover:bg-blue-500 hover:bg-opacity-70"
    }`;

  return (
    <nav className="bg-blue-600 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3">
        <button
          onClick={() => navigate("/")}
          className="text-2xl font-extrabold tracking-wide hover:opacity-90"
        >
          🚀 Pitch Builder
        </button>

        <div className="flex items-center gap-2 sm:gap-4">
          {user ? (
            <>
              <NavLink to="/ideaform" className={navLinkClasses}>
                Home
              </NavLink>
              <NavLink to="/mypitches" className={navLinkClasses}>
                My Pitches
              </NavLink>
              <button
                onClick={handleLogout}
                className="bg-white text-blue-600 px-3 py-1 rounded-md font-semibold cursor-pointer hover:bg-gray-100 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <NavLink to="/login" className={navLinkClasses}>
              Login
            </NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}
