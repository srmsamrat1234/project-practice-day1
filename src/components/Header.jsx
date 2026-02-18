import React from "react";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-gray-900 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        <h1 className="text-2xl font-bold tracking-wide">PlayRight</h1>

        <nav className="hidden md:flex space-x-8 text-lg">
          <Link to="/home" className="hover:text-yellow-400 transition">Home</Link>
          <Link to="/signup" className="hover:text-yellow-400 transition">Signup</Link>
          <Link to="/login" className="hover:text-yellow-400 transition">Login</Link>
        </nav>

        <Link
          to="/signup"
          className="hidden md:block bg-yellow-400 text-black px-5 py-2 rounded-lg font-semibold hover:bg-yellow-300 transition"
        >
          Get Started
        </Link>

      </div>
    </header>
  );
};

export default Header;
