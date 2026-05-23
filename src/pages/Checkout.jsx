import { Link } from "react-router-dom";

export default function Checkout({ cart }) {
  const phone = "996700123456";
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const deposit = Math.round(total * 0.5);

  function send(type) {
    if (!cart.length) return;

    const msg =
      ` Заказ\n` +
      cart.map((item) => `- ${item.name}`).join("\n") +
      `\n\nИтого: ${total} сом\n` +
      `Предоплата (${type}): ${type === "50%" ? deposit : total} сом`;

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  }

  return (
    <div className="min-h-screen p-4 sm:p-6 bg-purple-50/70 rounded-[32px] shadow-[0_20px_80px_rgba(139,92,246,0.1)]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-pink-600 font-semibold">Оформление</p>
          <h2 className="mt-3 text-4xl font-bold text-slate-900">Завершите ваш заказ</h2>
        </div>
        <Link className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 shadow-sm text-sm font-semibold text-pink-600 hover:bg-pink-50 transition" to="/cart">
          ← Назад в корзину
        </Link>
      </div>

      {!cart.length ? (
        <div className="rounded-[28px] bg-white p-8 text-center shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
          <p className="text-lg font-medium text-slate-700">Корзина пуста — добавьте торты в каталоге.</p>
          <Link className="inline-flex mt-5 rounded-full bg-pink-600 px-6 py-3 text-white font-semibold shadow-lg shadow-pink-500/20 hover:brightness-110 transition" to="/">
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <div className="grid gap-6">
          <div className="rounded-[32px] bg-white p-8 shadow-[0_18px_50px_rgba(139,92,246,0.12)]">
            <p className="text-sm uppercase tracking-[0.24em] text-pink-600 font-semibold">Общая сумма</p>
            <h3 className="mt-3 text-4xl font-bold text-slate-900">{total} сом</h3>
            <p className="mt-4 text-slate-600">Предоплата 50%: {deposit} сом</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <button
              onClick={() => send("50%")}
              className="rounded-3xl bg-gradient-to-r from-pink-600 to-violet-600 px-6 py-4 text-white font-semibold shadow-lg shadow-pink-500/20 transition hover:brightness-110"
            >
              Предоплата 50%
            </button>
            <button
              onClick={() => send("100%")}
              className="rounded-3xl border border-pink-200 bg-white px-6 py-4 text-pink-600 font-semibold shadow-sm transition hover:bg-pink-50"
            >
              Полная оплата
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
