// src/pages/BookingSummary.jsx
import { useParams, useNavigate } from "react-router-dom";

export default function BookingSummary() {
  const { city } = useParams();
  const navigate = useNavigate();
  const { flightDate, flightTime, flightPrice, hotel, totalPrice } = useLocation().state || {};

  return (
    <div className="max-w-3xl mx-auto mt-10 p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl">
      <h2 className="text-2xl font-bold text-center mb-6"> Bron ma'lumotlari</h2>

      <div className="space-y-4 mb-6">
        <div className="p-4 border rounded-lg">
          <strong> Shahar:</strong> {city}
        </div>
        <div className="p-4 border rounded-lg">
          <strong> Uchish sana:</strong> {flightDate}
        </div>
        <div className="p-4 border rounded-lg">
          <strong> Vaqt:</strong> {flightTime}
        </div>
        <div className="p-4 border rounded-lg">
          <strong> Mehmonxona:</strong> {hotel?.name}
        </div>
        <div className="p-4 border rounded-lg">
          <strong> Aviabilet narxi:</strong> ${flightPrice}
        </div>
        <div className="p-4 border rounded-lg">
          <strong> Mehmonxona narxi:</strong> ${hotel?.price}
        </div>
        <div className="p-4 border rounded-lg bg-blue-50 dark:bg-blue-900 font-bold text-lg">
          <strong> Umumiy narx:</strong> ${totalPrice}
        </div>
      </div>

      <button
        onClick={() => navigate(`/register/${city}`)}
        state={{ flightDate, flightTime, flightPrice, hotel, totalPrice }}
        className="w-full bg-gradient-to-r from-green-500 to-blue-600 text-white py-3 rounded-xl hover:scale-105 transition transform"
      >
        Ro'yxatdan o'tish →
      </button>
    </div>
  );
}