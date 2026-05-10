
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../config/firebase";

export default function Navbar({ user }) {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const navLinkClasses = ({ isActive }) =>
    `px-3 py-2 rounded-md font-medium transition block ${isActive
      ? "bg-white text-blue-600 shadow-sm"
      : "text-white hover:bg-blue-500 hover:bg-opacity-70"
    }`;

  return (
    <nav className="bg-blue-600 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex justify-between items-center">

          <button
            onClick={() => navigate("/")}
            className="text-xl sm:text-2xl font-extrabold tracking-wide hover:opacity-90"
          >
            🚀 Pitch Builder
          </button>


          <div className="hidden md:flex items-center gap-4">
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
                  className="bg-white text-blue-600 px-4 py-2 rounded-md font-semibold cursor-pointer hover:bg-gray-100 transition"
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

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-3xl font-bold"
          >
            {menuOpen ? "✖" : "☰"}
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden mt-4 flex flex-col gap-3 bg-blue-700 p-4 rounded-lg">
            {user ? (
              <>
                <NavLink
                  to="/ideaform"
                  className={navLinkClasses}
                  onClick={() => setMenuOpen(false)}
                >
                  Home
                </NavLink>

                <NavLink
                  to="/mypitches"
                  className={navLinkClasses}
                  onClick={() => setMenuOpen(false)}
                >
                  My Pitches
                </NavLink>

                <button
                  onClick={handleLogout}
                  className="bg-white text-blue-600 px-4 py-2 rounded-md font-semibold cursor-pointer hover:bg-gray-100 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                className={navLinkClasses}
                onClick={() => setMenuOpen(false)}
              >
                Login
              </NavLink>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}



