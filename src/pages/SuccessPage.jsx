// src/pages/SuccessPage.jsx
import { useParams, useLocation } from "react-router-dom";

export default function SuccessPage() {
  const { city } = useParams();
  const { state } = useLocation();

  const { flightDate, flightTime, price, name, surname } = state || {};

  // Bilet raqami generatsiya
  const ticketId = `FLT-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="max-w-4xl mx-auto mt-10 p-8">
      {/* Bilet dizayni */}
      <div className="bg-gradient-to-br from-blue-600 to-purple-800 text-white rounded-3xl shadow-2xl overflow-hidden relative">
        {/* Fon uchun chiroyli doiralar */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-24 -translate-x-24"></div>

        <div className="relative z-10 p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-sm opacity-90">QAYERDAN</p>
              <p className="text-2xl font-bold">TASHKENT</p>
            </div>
            <div className="text-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-10 w-10 mx-auto opacity-80"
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
              <p className="text-xs mt-1 opacity-80">✈️</p>
            </div>
            <div>
              <p className="text-sm opacity-90">QAYERGA</p>
              <p className="text-2xl font-bold">{city.toUpperCase()}</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 text-center mb-8">
            <div>
              <p className="text-sm opacity-90">SANA</p>
              <p className="text-lg font-semibold">{flightDate}</p>
            </div>
            <div>
              <p className="text-sm opacity-90">VAQT</p>
              <p className="text-lg font-semibold">{flightTime}</p>
            </div>
            <div>
              <p className="text-sm opacity-90">RAQAM</p>
              <p className="text-lg font-semibold">{ticketId}</p>
            </div>
          </div>

          <div className="border-t border-white/30 pt-4">
            <p className="text-sm opacity-90">YO'LOVCHI</p>
            <p className="text-xl font-bold">{name} {surname}</p>
          </div>

          <div className="mt-4 flex justify-between items-center">
            <div>
              <p className="text-sm opacity-90">NARX</p>
              <p className="text-2xl font-bold text-yellow-300">${price}</p>
            </div>
          </div>
        </div>

      
      </div>

      {/* SMS xabari */}
      <div className="text-center mt-8 p-6 bg-blue-50 dark:bg-gray-800 rounded-2xl border border-blue-100 dark:border-gray-700">
        <h3 className="text-xl font-bold text-blue-700 dark:text-blue-400">✅ Tabriklaymiz, {name}!</h3>
        <p className="text-gray-700 dark:text-gray-300 mt-2">
          Sizning bron qilishingiz muvaffaqiyatli amalga oshirildi.
        </p>
        <p className="text-gray-600 dark:text-gray-400 mt-3">
          <strong>Biz sizga SMS orqali bog'lanamiz</strong> — barcha ma'lumotlar yuboriladi.
        </p>
        <p className="text-sm text-gray-500 mt-4">
          Bilet raqami: <span className="font-mono font-bold">{ticketId}</span>
        </p>
      </div>

      {/* Amallar */}
      <div className="text-center mt-6 space-y-3">
        <button
          onClick={() => alert("PDF yuklab olinmoqda...")}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl hover:scale-105 transition transform font-semibold shadow-lg"
        >
          📄 PDF sifatida yuklab olish
        </button>

        <button
          onClick={() => window.print()}
          className="w-full border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 py-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition"
        >
          🖨️ Chiqarish
        </button>
      </div>
    </div>
  );
}