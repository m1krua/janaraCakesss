import React, { useState } from 'react';
import { useCart } from '../context/CartProvider';
import { Link } from 'react-router-dom';

const EmptyBoxIcon = () => (
  <div className="w-12 h-12 opacity-40 mb-4 flex items-center justify-center text-4xl">📦</div>
);

export default function CartPage() {
    const { cart, addToCart, removeFromCart, totalItems, totalPrice } = useCart();
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [comment, setComment] = useState('');

    const handleOrder = (e) => {
        e.preventDefault();

        if (!name.trim() || !phone.trim()) {
            alert('Пожалуйста, заполните ваше имя и номер телефона');
            return;
        }

        const bakeryPhone = "996501331063";
        const prepayment = totalPrice / 2;

        // Сборка сообщения для отправки в WhatsApp Жанаре
        let message = `🛒 * Новый заказ на Janara.cakes! *\n\n`;
        message += `👤 * Клиент:* ${name} \n`;
        message += `📞 * Телефон:* ${phone} \n\n`;
        message += `📦 * Заказ:*\n`;

        cart.forEach((item, index) => {
            message += `${index + 1}. ${item.name}`;
            if (item.weight) {
                message += ` (${item.weight}, вкус: ${item.filling})`;
            }
            message += ` — ${item.quantity} шт. (${item.price * item.quantity} сом) \n`;
        });

        if (comment.trim()) {
            message += `\n📝 * Пожелания:* ${comment} \n`;
        }

        message += `\n🔢 * Всего товаров:* ${totalItems} шт.`;
        message += `\n💰 * Итого сумма:* ${totalPrice} сом`;
        message += `\n💳 * Предоплата 50 %:* ${prepayment} сом`;

        const url = `https://wa.me/${bakeryPhone}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2D221E] p-6">
        <div className="max-w-4xl mx-auto">

            <Link to="/" className="inline-block mb-6 text-sm font-medium text-[#8C6D62] hover:text-[#3E2F29] transition-colors">
                ← Назад в магазин
            </Link>

            <h1 className="text-4xl font-bold text-[#3E2F29] mb-8">Оформление заказа</h1>

            <div className="grid md:grid-cols-3 gap-8">

                {/* Левая колонка: Список товаров и форма контактов */}
                <div className="md:col-span-2 space-y-6">
                    {cart.length === 0 ? (
                        <div className="text-center py-16 bg-white border border-[#EFE3D5] rounded-3xl shadow-sm flex flex-col items-center">
                            <EmptyBoxIcon />
                            <p className="text-[#5C4D46] opacity-70 mb-6">Ваша корзина пуста</p>
                            <Link to="/" className="bg-[#D4A396] text-white px-8 py-3 rounded-full font-semibold text-sm hover:bg-[#C29083] transition-colors">
                                Перейти к покупкам
                            </Link>
                        </div>
                    ) : (
                        <div className="bg-white border border-[#EFE3D5] rounded-3xl p-6 space-y-4 shadow-sm">
                            <h2 className="font-bold text-xl text-[#3E2F29] border-b border-[#F5EDE4] pb-2">Выбранные десерты</h2>
                            {cart.map((item) => (
                                <div key={item.id} className="flex gap-4 items-center py-2 border-b border-[#F5EDE4]/50 last:border-0">
                                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-xl" />
                                    <div className="flex-1">
                                        <h4 className="font-bold text-sm text-[#3E2F29] leading-tight">{item.name}</h4>

                                        {item.weight && (
                                            <p className="text-xs text-[#8C6D62] mt-1 bg-[#FAF6F0] px-2 py-1 rounded w-fit">
                                                {item.weight} • {item.filling}
                                            </p>
                                        )}

                                        <p className="text-xs text-[#8C6D62] mt-1">{item.price} сом</p>
                                        <div className="flex items-center gap-2 mt-2">
                                            <button onClick={() => removeFromCart(item.id)} className="w-6 h-6 bg-[#FAF6F0] border border-[#EFE3D5] rounded flex items-center justify-center text-xs font-bold hover:bg-[#D4A396] hover:text-white transition-colors cursor-pointer">-</button>
                                            <span className="text-xs font-semibold w-4 text-center">{item.quantity}</span>
                                            <button onClick={() => addToCart(item)} className="w-6 h-6 bg-[#FAF6F0] border border-[#EFE3D5] rounded flex items-center justify-center text-xs font-bold hover:bg-[#D4A396] hover:text-white transition-colors cursor-pointer">+</button>
                                        </div>
                                    </div>
                                    <p className="font-bold text-sm text-[#3E2F29]">{item.price * item.quantity} сом</p>
                                </div>
                            ))}
                        </div>
                    )}

                    <form onSubmit={handleOrder} className="bg-white border border-[#EFE3D5] rounded-3xl p-6 space-y-4 shadow-sm">
                        <h2 className="font-bold text-xl text-[#3E2F29] border-b border-[#F5EDE4] pb-2">Ваши контакты</h2>

                        <div className="grid sm:grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-[#5C4D46] uppercase">Ваше Имя:</label>
                                <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Имя" className="w-full bg-[#FAF6F0] border border-[#EFE3D5] rounded-xl p-3 text-sm focus:outline-none focus:border-[#D4A396]" />
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs font-semibold text-[#5C4D46] uppercase">Телефон:</label>
                                <input type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+996 (_) --" className="w-full bg-[#FAF6F0] border border-[#EFE3D5] rounded-xl p-3 text-sm focus:outline-none focus:border-[#D4A396]" />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <label className="text-xs font-semibold text-[#5C4D46] uppercase">Пожелания к декору или начинке:</label>
                            <textarea value={comment} onChange={(e) => setComment(e.target.value)} placeholder="Например: сделать надпись 'С днем рождения!'..." className="w-full h-24 bg-[#FAF6F0] border border-[#EFE3D5] rounded-xl p-3 text-sm focus:outline-none focus:border-[#D4A396] resize-none" />
                        </div>
                    </form>
                </div>

                {/* Правая колонка: Итоговый боковой чек */}
                <div className="bg-white border border-[#EFE3D5] p-6 rounded-3xl h-fit space-y-6 shadow-sm">
                    <h3 className="font-bold text-lg text-[#3E2F29] border-b border-[#F5EDE4] pb-2">Итого</h3>

                    <div className="space-y-3 text-sm text-[#5C4D46]">
                        <div className="flex justify-between">
                            <span>Количество товаров:</span>
                            <span className="font-semibold text-[#3E2F29]">{totalItems} шт.</span>
                        </div>

                        <div className="flex justify-between text-[#8C6D62] bg-[#FAF6F0] p-3 rounded-xl border border-[#EFE3D5]/40">
                            <span>Предоплата 50%:</span>
                            <span className="font-bold">{totalPrice / 2} сом</span>
                        </div>

                        <div className="flex justify-between border-t border-[#F5EDE4] pt-4 font-bold text-xl text-[#3E2F29]">
                            <span>Общая сумма:</span>
                            <span>{totalPrice} сом</span>
                        </div>
                    </div>

                    <div className="bg-amber-50/60 border border-amber-200/60 rounded-xl p-3 text-[11px] text-amber-800 leading-relaxed">
                        <p>⚠️ *Обратите внимание:* Работа над заказом начинается только после обсуждения деталей в чате и внесения предоплаты 50%.</p>
                        <p>Заказ принимается за 3-4 дня.</p>
                        <p>Свадебные торты — за неделю.</p>
                    </div>
                    <button
                        type="submit"
                        onClick={handleOrder}
                        disabled={cart.length === 0}
                        className={`w-full font-bold py-3.5 rounded-xl transition-all duration-300 shadow-md text-center text-sm ${cart.length === 0 ? 'bg-[#d1d1d1] text-[#7f7f7f] cursor-not-allowed shadow-none' : 'bg-[#D4A396] hover:bg-[#C29083] text-white shadow-[#D4A396]/10'}`}
                    >
                        {cart.length === 0 ? 'Добавьте товары в корзину' : 'Отправить заказ в WhatsApp'}
                    </button>
                </div>

            </div>
        </div>
    </div>
);
}