// src/pages/BookingPage.jsx
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";

export default function BookingPage() {
  const { city } = useParams();

  const cityPrices = {
    Seoul: 200,
    Rome: 300,
    Madrid: 500,
    Paris: 490,
    Tokyo: 580,
    Istanbul: 380,
    Dubai: 410,
    Bangkok: 420,
    NewYork: 700,
    Sydney: 850,
    Moscow: 200,
  };

  const basePrice = cityPrices[city] || 500;

  const flights = [
    { date: "2025-09-01", time: "08:30", price: basePrice },
    { date: "2025-09-03", time: "13:45", price: basePrice + 50 },
    { date: "2025-09-06", time: "19:15", price: basePrice - 30 },
    { date: "2025-09-09", time: "22:00", price: basePrice + 80 },
    { date: "2025-09-12", time: "06:10", price: basePrice - 40 },
  ];

  return (
    <div className="max-w-3xl mx-auto mt-10 p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl transition">
      <h2 className="text-2xl font-bold text-blue-700 dark:text-blue-400 mb-6">
        Uchish sanalari va vaqtlar: {city}
      </h2>

      <div className="space-y-4">
        {flights.map((f, i) => (
          <div
            key={i}
            className="flex justify-between items-center p-5 border rounded-lg shadow hover:shadow-lg transition dark:border-gray-600 dark:bg-gray-700"
          >
            <div>
              <span className="font-medium text-gray-800 dark:text-white">{f.date}</span>
              <span className="ml-2 text-gray-600 dark:text-gray-300">{f.time}</span>
            </div>
            <span className="font-semibold text-green-600">${f.price}</span>
            <Link
              to={`/register/${city}`}
              state={{ flightDate: f.date, flightTime: f.time, price: f.price }}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:scale-105 transition"
            >
              Buyurtma qilish
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
