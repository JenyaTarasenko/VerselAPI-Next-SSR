"use client";
import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState(""); // Для сообщений об успехе/ошибке

  async function handleSubmit(e: any) {
    e.preventDefault();
    setStatus("Отправка...");

    const data = {
      name: e.target.name.value,
      phone: e.target.phone.value,
    };

    const res = await fetch("/api/send-tg", {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" },
    });

    if (res.ok) {
      setStatus("✅ Заявка отправлена! Мы скоро свяжемся.");
      e.target.reset();
    } else {
      setStatus("❌ Ошибка. Попробуйте еще раз.");
    }
  }

  return (
    <div className="max-w-md mx-auto p-6 bg-slate-100 rounded-2xl shadow-inner">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <input name="name" placeholder="Ваше имя" required className="p-3 rounded-lg text-black" />
        <input name="phone" placeholder="Ваш телефон" required className="p-3 rounded-lg text-black" />
        <button type="submit" className="bg-green-600 text-white p-3 rounded-lg font-bold hover:bg-green-700 transition">
          Оставить заявку
        </button>
        {status && <p className="text-center font-medium text-slate-700">{status}</p>}
      </form>
    </div>
  );
}