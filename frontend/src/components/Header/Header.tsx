import React from "react";
import { Rocket } from "lucide-react";

const Header: React.FC = () => {
  return (
    <header className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Rocket className="w-6 h-6" />
          <h1 className="text-lg font-bold">MyApp</h1>
        </div>

        {/* Nav Buttons */}
        <nav className="flex gap-4">
          <button className="hover:text-gray-200">Home</button>
          <button className="hover:text-gray-200">About</button>
          <button className="bg-white text-pink-600 px-3 py-1 rounded hover:bg-gray-100">
            Login
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
