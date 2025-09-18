// src/components/FlightMap.jsx
export default function FlightMap({ selectedCountry }) {
  if (!selectedCountry) return null;

  const mapImages = {
    Korea: "https://i.imgur.com/3JZk6yL.jpeg",
    Japan: "https://i.imgur.com/9Xz1KjN.jpeg",
    Turkey: "https://i.imgur.com/7XcR2uP.jpeg",
    Italy: "https://i.imgur.com/5XaL9xG.jpeg",
    Spain: "https://i.imgur.com/8Xb1d2F.jpeg",
    France: "https://i.imgur.com/1aBn3mP.jpeg",
    default: "https://i.imgur.com/4Zf0H5u.jpeg",
  };

  const imgSrc = mapImages[selectedCountry] || mapImages.default;

  return (
    <div className="mt-8 text-center">
      <h4 className="text-lg font-semibold text-gray-800 mb-4">📍 {selectedCountry} xaritasi</h4>
      <img
        src={imgSrc}
        alt={selectedCountry}
        className="w-full max-w-2xl mx-auto rounded-xl shadow-lg"
        style={{ height: "300px", objectFit: "cover" }}
      />
      <p className="text-sm text-gray-500 mt-2">Bu yerda {selectedCountry}ning asosiy shaharlari joylashgan</p>
    </div>
  );
}