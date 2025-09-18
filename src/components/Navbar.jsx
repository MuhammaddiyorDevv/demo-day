// src/components/Navbar.jsx
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar({ darkMode, setDarkMode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const menuItems = [
    { name: "Home", path: "/" },
    { name: "Flights", path: "/destination/Madrid" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
    { name: "News", path: "/news" },
  ];

  return (
    <nav
      className={`${
        darkMode
          ? "bg-black text-white shadow-lg"
          : "bg-white/90 text-gray-800 shadow-xl"
      } 
      backdrop-blur-lg px-8 py-4 flex items-center justify-between sticky top-0 z-50 border-b ${
        darkMode ? "border-gray-700" : "border-white/20"
      } transition-colors duration-300`}
      style={{ height: "72px" }}
    >
      {/* Logo */}
      <Link to="/" className="flex items-center space-x-3 group">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
            />
          </svg>
        </div>
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
          FlyUz
        </h1>
      </Link>

      {/* Desktop menyu */}
      <ul className="hidden md:flex space-x-10 font-bold text-lg">
        {menuItems.map((item) => (
          <li key={item.name} className="group">
            <Link
              to={item.path}
              className={`relative px-3 py-1 transition-all duration-300 ${
                darkMode
                  ? "text-gray-300 hover:text-white"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              {item.name}
              <span
                className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 group-hover:w-full transition-all duration-300`}
              ></span>
            </Link>
          </li>
        ))}

        {/* Dark Mode */}
        <li>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`flex items-center space-x-1 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
              darkMode
                ? "bg-yellow-400 text-gray-900 shadow-lg hover:shadow-yellow-300"
                : "bg-gray-800 text-yellow-300 hover:bg-gray-700"
            }`}
          >
            {darkMode ? (
              <>
                <span>☀️</span>
                <span>Yorug'</span>
              </>
            ) : (
              <>
                <span>🌙</span>
                <span>Tungi</span>
              </>
            )}
          </button>
        </li>
      </ul>

      {/* Mobil menyu tugmasi */}
      <div className="md:hidden flex items-center space-x-3">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`p-2 rounded-full ${
            darkMode
              ? "bg-yellow-400 text-gray-900"
              : "bg-gray-800 text-yellow-300"
          }`}
        >
          {darkMode ? "☀️" : "🌙"}
        </button>
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 rounded-md focus:outline-none"
        >
          {menuOpen ? (
            // "X" icon
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // Burger icon
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobil menyu */}
      {menuOpen && (
        <div
          className={`absolute top-20 left-0 w-full px-8 py-6 flex flex-col space-y-6 md:hidden shadow-lg ${
            darkMode ? "bg-black text-white" : "bg-white text-gray-800"
          }`}
        >
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setMenuOpen(false)}
              className="font-semibold text-lg hover:text-blue-500 transition"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
