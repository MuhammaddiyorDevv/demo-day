// src/components/Footer.jsx
import { Link } from "react-router-dom";
import { PlaneIcon, LocationIcon } from "../components/Icons";

export default function Footer({ darkMode }) {
  return (
    <footer
      className={`py-12 mt-20 ${
        darkMode
          ? "bg-gray-900 text-gray-300" // Tungi rejim: qora fon
          : "bg-gray-200 text-gray-800" // Kungi rejim: kulrang fon
      } text-center`}
    >
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <PlaneIcon className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-2xl font-bold">FlyUz</h3>
          </div>

          {/* Matn */}
          <div>
            <p className="text-lg font-semibold">
              Dunyoning barcha burchaklariga — tez, arzon, xavfsiz.
            </p>
          </div>

          {/* Ijtimoiy tarmoqlar */}
          <div className="flex space-x-6">
            <a href="#" className="hover:scale-110 transition transform">
              <PlaneIcon className="w-5 h-5" />
            </a>
            <a href="#" className="hover:scale-110 transition transform">
              <LocationIcon className="w-5 h-5" />
            </a>
          </div>
        </div>

        <div
          className={`mt-8 pt-6 border-t ${
            darkMode ? "border-white/20" : "border-gray-400/40"
          } text-sm opacity-80`}
        >
          <p>© 2025 FlyUz. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  );
}
