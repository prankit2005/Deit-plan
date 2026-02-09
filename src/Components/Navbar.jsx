import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Dumbbell, Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-yellow-500 font-bold text-2xl"
        >
          <Dumbbell className="w-6 h-6 text-yellow-500" />
          SmartFit<span className="text-gray-800">AI</span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-gray-700 font-semibold">
          <Link
            to="/"
            className="hover:text-yellow-500 transition-colors duration-200"
          >
            Home
          </Link>
          <Link
            to="/about"
            className="hover:text-yellow-500 transition-colors duration-200"
          >
            About
          </Link>
          <Link
            to="/plans"
            className="hover:text-yellow-500 transition-colors duration-200"
          >
            Plans
          </Link>
          <Link
            to="/login"
            className="hover:text-yellow-500 transition-colors duration-200"
          >
            Login
          </Link>

<Link
  to="/signup"
  className="bg-yellow-400 px-4 py-2 rounded-full text-black font-medium hover:bg-yellow-300 transition"
>
  Signup
</Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-gray-800 focus:outline-none"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-white shadow-lg flex flex-col items-center py-6 space-y-4 text-gray-700 font-semibold">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="hover:text-yellow-500"
          >
            Home
          </Link>
          <Link
            to="/about"
            onClick={() => setOpen(false)}
            className="hover:text-yellow-500"
          >
            About
          </Link>
          <Link
            to="/plans"
            onClick={() => setOpen(false)}
            className="hover:text-yellow-500"
          >
            Plans
          </Link>
          <Link
            to="/login"
            onClick={() => setOpen(false)}
            className="hover:text-yellow-500"
          >
            Login
          </Link>

          <button className="bg-yellow-400 px-6 py-2 rounded-full text-black font-medium hover:bg-yellow-300 transition">
            Signup
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
