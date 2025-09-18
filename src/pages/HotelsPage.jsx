// src/pages/HotelsPage.jsx
import { useParams, useNavigate } from "react-router-dom";
import { MapPin, Star, BedDouble, Wifi } from "lucide-react";

export default function HotelsPage() {
  const { city } = useParams();
  const navigate = useNavigate();

  // Har bir shahar uchun mehmonxonalar
  const hotels = {
    // Avvalgi shaharlar (Seoul, Rome, Paris, Madrid, Barcelona, Sydney, Moscow, Petersburg)...
    Seoul: [
      { name: "Seoul Grand Hotel", price: 120, rating: 4.5, img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80", address: "Gangnam, Seoul" },
      { name: "Lotte City Hotel", price: 140, rating: 4.6, img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80", address: "Myeongdong, Seoul" },
    ],
    Rome: [
      { name: "Colosseum Hotel", price: 150, rating: 4.7, img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80", address: "Piazza Venezia, Rome" },
      { name: "Vatican Luxury Stay", price: 180, rating: 4.9, img: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80", address: "Vatican City, Rome" },
    ],
    Paris: [
      { name: "Eiffel Tower View Hotel", price: 200, rating: 4.8, img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80", address: "Champ de Mars, Paris" },
      { name: "Montmartre Cozy Stay", price: 110, rating: 4.1, img: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80", address: "Montmartre, Paris" },
    ],
    Madrid: [
      { name: "Madrid Central Hotel", price: 130, rating: 4.4, img: "https://images.unsplash.com/photo-1551888419-7f2b1a27c7a3?w=800&q=80", address: "Gran Via, Madrid" },
      { name: "Royal Palace Stay", price: 160, rating: 4.7, img: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?w=800&q=80", address: "Plaza Mayor, Madrid" },
    ],
    Barcelona: [
      { name: "Sagrada Familia Hotel", price: 170, rating: 4.8, img: "https://images.unsplash.com/photo-1560347876-aeef00ee58a1?w=800&q=80", address: "Eixample, Barcelona" },
      { name: "Barcelona Beach Resort", price: 190, rating: 4.6, img: "https://images.unsplash.com/photo-1501117716987-c8e1ecb2101f?w=800&q=80", address: "Barceloneta, Barcelona" },
    ],
    Sydney: [
      { name: "Opera House View Hotel", price: 210, rating: 4.9, img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80", address: "Sydney Harbour, Sydney" },
      { name: "Bondi Beach Resort", price: 180, rating: 4.7, img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80", address: "Bondi, Sydney" },
    ],
    Moscow: [
      { name: "Red Square Hotel", price: 140, rating: 4.5, img: "https://images.unsplash.com/photo-1505842465776-3d90f616310d?w=800&q=80", address: "Red Square, Moscow" },
      { name: "Moscow Luxury Inn", price: 170, rating: 4.6, img: "https://images.unsplash.com/photo-1544986581-efac024faf62?w=800&q=80", address: "Tverskaya, Moscow" },
    ],
    Petersburg: [
      { name: "Hermitage Hotel", price: 150, rating: 4.7, img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80", address: "Palace Square, Saint Petersburg" },
      { name: "Neva River View Hotel", price: 130, rating: 4.4, img: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&q=80", address: "Neva Embankment, Saint Petersburg" },
    ],

    // 🔥 Yangi shaharlar
    "New York": [
      { name: "Times Square Hotel", price: 220, rating: 4.8, img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80", address: "Times Square, NYC" },
      { name: "Central Park Stay", price: 250, rating: 4.9, img: "https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?w=800&q=80", address: "Manhattan, NYC" },
    ],
    "Los Angeles": [
      { name: "Hollywood View Hotel", price: 200, rating: 4.7, img: "https://images.unsplash.com/photo-1549924231-f129b911e442?w=800&q=80", address: "Hollywood Blvd, LA" },
      { name: "Santa Monica Resort", price: 230, rating: 4.8, img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80", address: "Santa Monica, LA" },
    ],
    London: [
      { name: "Big Ben Hotel", price: 210, rating: 4.7, img: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=800&q=80", address: "Westminster, London" },
      { name: "London Eye Stay", price: 240, rating: 4.9, img: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?w=800&q=80", address: "South Bank, London" },
    ],
    Manchester: [
      { name: "Etihad View Hotel", price: 180, rating: 4.5, img: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80", address: "City Center, Manchester" },
      { name: "Old Trafford Inn", price: 190, rating: 4.6, img: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80", address: "Old Trafford, Manchester" },
    ],
    Zurich: [
      { name: "Lake Zurich Hotel", price: 260, rating: 4.9, img: "https://images.unsplash.com/photo-1501117716987-c8e1ecb2101f?w=800&q=80", address: "Bahnhofstrasse, Zurich" },
      { name: "Swiss Alps Luxury", price: 280, rating: 5.0, img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=800&q=80", address: "Central Zurich" },
    ],
    Dubai: [
      { name: "Burj Khalifa Hotel", price: 300, rating: 5.0, img: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?w=800&q=80", address: "Downtown Dubai" },
      { name: "Palm Jumeirah Resort", price: 270, rating: 4.9, img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80", address: "Palm Jumeirah, Dubai" },
    ],
    "Abu Dhabi": [
      { name: "Sheikh Zayed View Hotel", price: 240, rating: 4.8, img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80", address: "Sheikh Zayed Road, Abu Dhabi" },
      { name: "Corniche Luxury Stay", price: 260, rating: 4.9, img: "https://images.unsplash.com/photo-1544986581-efac024faf62?w=800&q=80", address: "Corniche, Abu Dhabi" },
    ],
  };

  const cityHotels = hotels[city] || [];

  const handleBooking = (hotel) => {
    navigate(`/register/${city}`, {
      state: { flightDate: "2025-09-15", flightTime: "14:30", price: hotel.price, hotelName: hotel.name },
    });
  };

  return (
    <div className="max-w-5xl mx-auto mt-12 p-6">
      <h2 className="text-3xl font-bold text-center mb-8 text-blue-600">
        🏨 {city} shahridagi mehmonxonalar
      </h2>

      {cityHotels.length === 0 ? (
        <p className="text-center text-gray-500">Hozircha {city} uchun mehmonxonalar mavjud emas.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {cityHotels.map((hotel, index) => (
            <div
              key={index}
              className="rounded-2xl shadow-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition transform hover:-translate-y-1 bg-white"
            >
              <img src={hotel.img} alt={hotel.name} className="w-full h-56 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{hotel.name}</h3>
                <div className="flex items-center text-yellow-500 mb-3">
                  <Star className="w-5 h-5 mr-1" />
                  <span className="font-medium">{hotel.rating} / 5</span>
                </div>
                <div className="flex items-center text-gray-600 mb-2">
                  <MapPin className="w-5 h-5 mr-2 text-blue-500" />
                  <span>{hotel.address}</span>
                </div>
                <div className="flex gap-4 text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <BedDouble className="w-5 h-5 text-purple-500" />
                    <span>Xona</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Wifi className="w-5 h-5 text-green-500" />
                    <span>Wi-Fi</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-green-600">${hotel.price}/kecha</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
