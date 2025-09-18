// src/pages/DestinationDetail.jsx
import { useParams, Link } from "react-router-dom";
import { Plane, Hotel } from "lucide-react"; // Iconlar qo‘shildi

export default function DestinationDetail() {
  const { city } = useParams();

  return (
    <div className="max-w-4xl mx-auto mt-12 p-10 bg-white rounded-3xl shadow-2xl border border-gray-100">
      <h2 className="text-4xl font-extrabold text-gray-800 mb-4">{city}</h2>
      <p className="text-gray-600 mb-8 text-lg leading-relaxed">
        {city} shahri — madaniyat, tarix va zamonaviylikning ajoyib aralashmasi.
      </p>

      <div className="flex flex-wrap gap-6">
        {/* Bilet bron qilish */}
        <Link
          to={`/booking/${city}`}
          className="flex items-center gap-3 bg-gradient-to-r from-blue-600 to-blue-500 text-white px-6 py-3 rounded-xl font-medium hover:scale-105 transition transform shadow-lg"
        >
          <Plane className="w-5 h-5" />
          <span>Bilet bron qilish</span>
        </Link>

        {/* Mehmonxonalar */}
        <Link
          to={`/hotels/${city}`}
          className="flex items-center gap-3 bg-gradient-to-r from-purple-600 to-purple-500 text-white px-6 py-3 rounded-xl font-medium hover:scale-105 transition transform shadow-lg"
        >
          <Hotel className="w-5 h-5" />
          <span>Mehmonxonalar</span>
        </Link>
      </div>
    </div>
  );
}
