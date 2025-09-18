// src/pages/Contact.jsx
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

export default function Contact() {
  return (
    <div className="max-w-5xl mx-auto mt-12 p-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Bog'lanish</h1>
        <p className="text-xl text-gray-600">
          Savollaringiz bo'lsa, bizga yozing — 24 soat ichida javob beramiz.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        {/* Kontaktlar */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-800">Biz bilan aloqa</h2>
          <div className="space-y-4 text-gray-600">
            <p><strong>Manzil:</strong> Toshkent, Sergeli tumani. CoddyCamp</p>
            <p><strong>Telefon:</strong> +998 33 033 69 63</p>
            <p><strong>Email:</strong> info@flyuz.uz</p>
            <p><strong>Hamkorlik:</strong> Xurshid@flyuz.uz</p>
            <p><strong>Ish vaqti:</strong> 24/7</p>
          </div>
        </div>

        {/* Xarita */}
        <div className="rounded-2xl overflow-hidden shadow-2xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=..."
            className="w-full h-80 border-0"
            allowFullScreen
            title="Manzil"
          ></iframe>
        </div>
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
