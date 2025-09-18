// src/pages/RegisterPage.jsx
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function RegisterPage() {
  const { city } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();

  const { flightDate, flightTime, price, hotelName } = state || {};

  const [form, setForm] = useState({
    name: "",
    surname: "",
    phone: "",
    passportId: "",
    cardNumber: "",
    cardExpiry: "",
    cardCvv: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "cardNumber") {
      const v = value.replace(/\D/g, "").match(/.{1,4}/g);
      setForm({ ...form, cardNumber: !v ? "" : v.slice(0, 4).join(" ") });
      return;
    }

    if (name === "cardExpiry") {
      const v = value.replace(/\D/g, "");
      setForm({
        ...form,
        cardExpiry: v.length >= 3 ? v.slice(0, 2) + "/" + v.slice(2, 4) : v,
      });
      return;
    }

    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name || !form.surname || !form.phone || !form.passportId) {
      alert("Iltimos, barcha ma'lumotlarni kiriting");
      return;
    }

    if (!form.cardNumber || !form.cardExpiry || !form.cardCvv) {
      alert("Iltimos, karta ma'lumotlarini kiriting");
      return;
    }

    setTimeout(() => {
      navigate(`/success/${city}`, {
        state: {
          flightDate,
          flightTime,
          price,
          hotelName,
          name: form.name,
          surname: form.surname,
          phone: form.phone,
          passportId: form.passportId,
        },
      });
    }, 1500);
  };

  return (
    <div className="max-w-2xl mx-auto mt-12 p-8 bg-white rounded-3xl shadow-2xl border border-gray-100">
      {/* Sarlavha */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800">
          {city} uchun ro'yxatdan o'tish
        </h2>
        <p className="text-gray-500 mt-2">
          Ma'lumotlaringizni to'ldiring va bronni yakunlang
        </p>
      </div>

      {/* Tanlangan mehmonxona */}
      {hotelName && (
        <div className="mb-6 p-4 border border-blue-200 rounded-xl bg-blue-50">
          <p className="text-gray-700">
            🏨 Siz tanladingiz:{" "}
            <span className="font-bold text-blue-600">{hotelName}</span>
          </p>
          <p className="text-gray-600">
            💵 Narxi: <span className="font-semibold">${price} / kecha</span>
          </p>
          {flightDate && (
            <p className="text-gray-600">
              📅 Sana: <span className="font-medium">{flightDate}</span> ⏰{" "}
              <span className="font-medium">{flightTime}</span>
            </p>
          )}
        </div>
      )}

      {/* Forma */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Shaxsiy ma'lumotlar */}
        <div className="space-y-5">
          <input
            type="text"
            name="name"
            placeholder="Ism"
            value={form.name}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl px-5 py-4"
            required
          />

          <input
            type="text"
            name="surname"
            placeholder="Familya"
            value={form.surname}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl px-5 py-4"
            required
          />

          <input
            type="tel"
            name="phone"
            placeholder="Telefon raqam"
            value={form.phone}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl px-5 py-4"
            required
          />

          <input
            type="text"
            name="passportId"
            placeholder="Pasport ID (AA1234567)"
            value={form.passportId}
            onChange={handleChange}
            pattern="[A-Za-z]{2}[0-9]{7}"
            title="Masalan: AB1234567"
            className="w-full border-2 border-dashed border-purple-300 rounded-xl px-5 py-4 font-mono"
            required
          />
        </div>

        {/* Karta ma'lumotlari */}
        <div className="space-y-5 pt-6 border-t border-gray-200">
          <input
            type="text"
            name="cardNumber"
            placeholder="Karta raqami (1234 5678 9012 3456)"
            value={form.cardNumber}
            onChange={handleChange}
            maxLength="19"
            className="w-full border border-gray-300 rounded-xl px-5 py-4 font-mono"
            required
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="cardExpiry"
              placeholder="Oy/Yil (03/27)"
              value={form.cardExpiry}
              onChange={handleChange}
              maxLength="5"
              className="w-full border border-gray-300 rounded-xl px-5 py-4"
              required
            />

            <input
              type="text"
              name="cardCvv"
              placeholder="CVV (3 raqam)"
              value={form.cardCvv}
              onChange={handleChange}
              maxLength="3"
              className="w-full border border-gray-300 rounded-xl px-5 py-4 font-mono"
              required
            />
          </div>
        </div>

        {/* Yuborish tugmasi */}
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl font-bold hover:scale-105 transition"
        >
          Ro'yxatdan o'tish
        </button>
      </form>

      {/* Qo'shimcha ma'lumot */}
      <div className="mt-8 text-center text-sm text-gray-500 border-t border-gray-200 pt-4">
        <p>
          Ushbu to'lov {city} shahri{" "}
          {hotelName ? `mehmonxonasi uchun` : `aviabilet narxini`} qoplaydi.
        </p>
      </div>
    </div>
  );
}
