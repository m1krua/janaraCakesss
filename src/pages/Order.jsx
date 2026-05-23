import { useState } from "react";
import { Link } from "react-router-dom";

export default function Order({ cart = [] }) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  const phone = "996700123456";
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const canSend = name.trim().length > 0;

  function sendOrder(type) {
    if (!canSend) return;

    const msg =
      ` ЗАКАЗ ТОРТА\n\n` +
      `Имя: ${name}\n` +
      `Адрес: ${address}\n\n` +
      `Товары:\n` +
      cart.map((item) => `- ${item.name} (${item.price} сом)`).join("\n") +
      `\n\nИтого: ${total} сом\n` +
      `Предоплата (${type}): ${type === "50%" ? Math.round(total * 0.5) : total} сом`;

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  }

  return (
    <div className="min-h-screen p-4 sm:p-6 bg-purple-50/70 rounded-[32px] shadow-[0_20px_80px_rgba(139,92,246,0.1)]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-pink-600 font-semibold">Быстрый заказ</p>
          <h2 className="mt-3 text-4xl font-bold text-slate-900">Закажите торт в WhatsApp</h2>
        </div>
        <Link className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 shadow-sm text-sm font-semibold text-pink-600 hover:bg-pink-50 transition" to="/">
          ← Вернуться в каталог
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[32px] bg-white p-8 shadow-[0_18px_50px_rgba(139,92,246,0.12)] space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Ваше имя</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-3xl border border-slate-200 px-5 py-4 text-slate-800 outline-none transition focus:border-pink-400"
              placeholder="Введите имя"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Адрес доставки</label>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full rounded-3xl border border-slate-200 px-5 py-4 text-slate-800 outline-none transition focus:border-pink-400"
              placeholder="Улица, дом, кв."
            />
          </div>
          <button
            disabled={!canSend}
            onClick={() => sendOrder("50%")}
            className="w-full rounded-3xl bg-gradient-to-r from-pink-600 to-violet-600 px-6 py-4 text-white font-semibold shadow-lg shadow-pink-500/20 transition hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Заказать предоплату 50%
          </button>
          <button
            disabled={!canSend}
            onClick={() => sendOrder("100%")}
            className="w-full rounded-3xl border border-pink-200 bg-white px-6 py-4 text-pink-600 font-semibold shadow-sm transition hover:bg-pink-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Заказать полную оплату
          </button>
        </div>

        <div className="rounded-[32px] bg-white p-8 shadow-[0_18px_50px_rgba(139,92,246,0.12)]">
          <p className="text-sm uppercase tracking-[0.24em] text-pink-600 font-semibold">Итог</p>
          <div className="mt-4 space-y-4">
            {cart.length === 0 ? (
              <p className="text-sm text-slate-500">Корзина пустая, выберите торт в каталоге.</p>
            ) : (
              <>
                <div className="space-y-3">
                  {cart.map((item, index) => (
                    <div key={index} className="flex justify-between text-slate-700">
                      <span>{item.name}</span>
                      <span>{item.price} сом</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between items-center border-t border-slate-200 pt-4 text-slate-900">
                  <span className="font-semibold">Итого</span>
                  <span className="text-xl font-bold">{total} сом</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
