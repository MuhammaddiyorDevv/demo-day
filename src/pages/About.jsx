// src/pages/About.jsx
import { Link } from "react-router-dom";
import { FaUsers, FaPlaneDeparture, FaHeadset, FaArrowLeft } from "react-icons/fa"; // iconlar

export default function About() {
  return (
    <div className="max-w-5xl mx-auto mt-12 p-8">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
          Biz haqimizda
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          FlyUz — Arzon va Qulay
        </p>
      </div>

      {/* Jamoa haqida */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Bu Sayt</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            2025-yildan buyon ishlayapmiz. Har oy 2,000+ mijozga xizmat ko'rsatamiz. Biz hamkorlik qilamiz: Turkish Airlines, Emirates, Uzbekistan Airways, Pegasus va boshqalar bilan.
          </p>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
            alt="Jamoa"
            className="w-full h-64 object-cover"
          />
        </div>
      </div>

      {/* Statistika */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <StatCard number="100,000+" label="Muvaffaqiyatli bronlar" color="blue" icon={<FaUsers className="text-blue-600 text-4xl mb-3" />} />
        <StatCard number="10+" label="Xalqaro yo'nalishlar" color="purple" icon={<FaPlaneDeparture className="text-purple-600 text-4xl mb-3" />} />
        <StatCard number="24/7" label="Qo'llab-quvvatlash" color="green" icon={<FaHeadset className="text-green-600 text-4xl mb-3" />} />
      </div>

      {/* Bosh sahifaga qaytish */}
      <div className="text-center">
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-xl hover:scale-105 transition transform font-semibold shadow-lg"
        >
          <FaArrowLeft className="text-lg" />
          Bosh sahifaga qaytish
        </Link>
      </div>
    </div>
  );
}

function StatCard({ number, label, color, icon }) {
  const colors = {
    blue: "from-blue-50 to-blue-100",
    purple: "from-purple-50 to-purple-100",
    green: "from-green-50 to-green-100",
  };
  return (
    <div className={`p-6 rounded-2xl bg-gradient-to-b ${colors[color]} shadow hover:shadow-xl transition flex flex-col items-center`}>
      {icon}
      <div className="text-3xl font-bold text-gray-800">{number}</div>
      <div className="text-gray-600">{label}</div>
    </div>
  );
}
