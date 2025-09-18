// src/pages/News.jsx
import { Link } from "react-router-dom";
import { FaArrowLeft, FaRegCalendarAlt, FaTag, FaArrowRight } from "react-icons/fa";

export default function NewsPage() {
  const news = [
    {
      id: 1,
      title: "Turkiyaga elektron vizasiz kirish boshlandi!",
      excerpt:
        "2025-yildan boshlab O'zbekiston fuqarolari 90 kunga elektron vizasiz Turkiyaga kirish huquqiga ega bo'ldi.",
      image:
        "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      date: "15 April, 2025",
      category: "Viza yangiliklari",
    },
    {
      id: 2,
      title: "Yoz mavsumida arzon bilet narxlari e'lon qilindi",
      excerpt:
        "Emirates va Pegasus aviakompaniyalari yoz mavsumiga bag'ishlangan aksiyalarni e'lon qildi.",
      image:
        "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      date: "10 April, 2025",
      category: "Aksiya",
    },
    {
      id: 3,
      title: "Yangi yo'nalish: Toshkent — Bali bevosita reys",
      excerpt:
        "Uzbekistan Airways yangi bevosita reysni ishga tushirdi. Har chorshanba va shanba.",
      image:
        "https://images.unsplash.com/photo-1557800636-894a64c1696f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      date: "5 April, 2025",
      category: "Yangi reys",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto mt-12 p-6">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
          Yangiliklar & E'lonlar
        </h1>
        <p className="text-gray-600 text-lg">
          Sayohat dunyosidagi so'nggi yangiliklar, aksiya va qoidalar.
        </p>
      </div>

      {/* News Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
        {news.map((item) => (
          <Link
            key={item.id}
            to={`/news/${item.id}`}
            className="group relative bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 transition-transform transform hover:-translate-y-3 hover:shadow-2xl"
          >
            {/* Rasm */}
            <div className="overflow-hidden relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition"></span>
            </div>

            {/* Content */}
            <div className="p-6 relative z-10">
              <div className="flex items-center gap-2 mb-3 text-sm text-blue-600 font-medium">
                <FaTag />
                <span>{item.category}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm mb-5 line-clamp-3">
                {item.excerpt}
              </p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <div className="flex items-center gap-2">
                  <FaRegCalendarAlt className="text-purple-500" />
                  <span>{item.date}</span>
                </div>
              </div>
            </div>

            {/* Gradient Border Hover */}
            <span className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-500/50 transition-all"></span>
          </Link>
        ))}
      </div>

      {/* Back Button */}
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
