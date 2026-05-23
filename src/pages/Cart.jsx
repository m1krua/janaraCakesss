import { Link } from "react-router-dom";

export default function Cart({ cart, removeItem }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen p-4 sm:p-6 bg-purple-50/70 rounded-[32px] shadow-[0_20px_80px_rgba(139,92,246,0.1)]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-pink-600 font-semibold">Корзина</p>
          <h2 className="mt-3 text-4xl font-bold text-slate-900">Ваши выбранные торты</h2>
        </div>
        <Link className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 shadow-sm text-sm font-semibold text-pink-600 hover:bg-pink-50 transition" to="/">
          ← Вернуться в каталог
        </Link>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-[28px] bg-white p-8 text-center shadow-[0_16px_50px_rgba(15,23,42,0.08)]">
          <p className="text-lg font-medium text-slate-700">Корзина пока пуста.</p>
          <Link className="inline-flex mt-4 rounded-full bg-pink-600 px-6 py-3 text-white font-semibold shadow-lg shadow-pink-500/20 hover:brightness-110 transition" to="/">
            Выбрать торт
          </Link>
        </div>
      ) : (
        <div className="grid gap-6">
          <div className="space-y-4">
            {cart.map((item, index) => (
              <div key={index} className="flex items-center justify-between gap-4 rounded-[24px] bg-white p-5 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
                <div>
                  <p className="font-semibold text-slate-900">{item.name}</p>
                  <p className="text-sm text-slate-500">{item.price} сом</p>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="rounded-full bg-pink-50 px-4 py-2 text-pink-700 font-semibold transition hover:bg-pink-100"
                >
                  Удалить
                </button>
              </div>
            ))}
          </div>

          <div className="rounded-[32px] bg-white p-8 shadow-[0_18px_50px_rgba(139,92,246,0.12)]">
            <p className="text-sm uppercase tracking-[0.24em] text-pink-600 font-semibold">Общая сумма</p>
            <h3 className="mt-3 text-4xl font-bold text-slate-900">{total} сом</h3>
            <Link className="mt-8 inline-flex w-full justify-center rounded-2xl bg-gradient-to-r from-pink-500 to-violet-500 px-6 py-4 text-white font-semibold shadow-lg shadow-pink-500/20 hover:brightness-110 transition" to="/checkout">
              Оформить заказ
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
