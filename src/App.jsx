// src/App.js
import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FlightSearch from "./components/FlightSearch";
import DestinationDetail from "./pages/DestinationDetail";
import BookingPage from "./pages/BookingPage";
import RegisterPage from "./pages/RegisterPage";
import About from "./pages/About";
import Contact from "./pages/Contact";
import HotelsPage from "./pages/HotelsPage";
import SuccessPage from "./pages/SuccessPage";
import NewsPage from "./pages/NewsPage"; // ✅ To'g'ri fayl nomi

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={`min-h-screen flex flex-col ${darkMode ? 'bg-gray-900 text-white' : 'bg-gradient-to-br from-blue-50 to-purple-50 text-gray-800'}`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<FlightSearch />} />
            <Route path="/destination/:city" element={<DestinationDetail />} />
            <Route path="/booking/:city" element={<BookingPage />} />
            <Route path="/register/:city" element={<RegisterPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/hotels/:city" element={<HotelsPage />} />
            <Route path="/success/:city" element={<SuccessPage />} />
            <Route path="/news" element={<NewsPage />} /> {/* ✅ Yo'nalish */}
          </Routes>
        </div>
      </main>
      
      <Footer darkMode={darkMode} />
    </div>
  );
}