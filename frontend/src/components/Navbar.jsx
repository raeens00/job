import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { AuthContext } from "../context/AuthContext";
import { Menu, X } from "lucide-react"; // icons for mobile menu

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white shadow-lg px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo / Title */}
        <Link
          to="/"
          className="text-2xl font-bold tracking-wide hover:scale-105 transition-transform"
        >
          Job<span className="text-yellow-300">Portal</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden sm:flex items-center gap-6">
          {user ? (
            <>
              <span className="capitalize bg-white/20 px-3 py-1 rounded-md text-sm font-medium">
                {user.role}
              </span>
              <button
                onClick={logout}
                className="bg-white text-indigo-700 font-semibold px-4 py-1.5 rounded-lg shadow hover:bg-gray-100 transition-all"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hover:text-yellow-300 font-medium transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-white text-indigo-700 font-semibold px-4 py-1.5 rounded-lg shadow hover:bg-gray-100 transition-all"
              >
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="sm:hidden focus:outline-none"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="sm:hidden mt-4 flex flex-col gap-3 bg-white/10 p-4 rounded-lg backdrop-blur-md"
        >
          {user ? (
            <>
              <span className="capitalize bg-white/20 px-3 py-1 rounded-md text-sm font-medium">
                {user.role}
              </span>
              <button
                onClick={logout}
                className="bg-white text-indigo-700 font-semibold px-4 py-1.5 rounded-lg shadow hover:bg-gray-100 transition-all"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="block text-white font-medium hover:text-yellow-300 transition"
                onClick={() => setOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block bg-white text-indigo-700 font-semibold px-4 py-1.5 rounded-lg text-center hover:bg-gray-100 transition-all"
                onClick={() => setOpen(false)}
              >
                Register
              </Link>
            </>
          )}
        </motion.div>
      )}
    </motion.nav>
  );
}
