import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartProvider';

// Импорт твоего кастомного SVG десерта из папки assets
import pastryIcon from '../assets/pastry.svg';

export default function CakeCard({ cake }) {
  const { addToCart } = useCart();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showAdded, setShowAdded] = useState(false);

  // Внутренние состояния модального окна для выбора параметров десерта
  const [selectedOption, setSelectedOption] = useState(cake.hasOptions ? cake.options[0] : null);
  const [selectedFilling, setSelectedFilling] = useState(cake.hasOptions ? cake.fillings[0] : null);
  const [quantity, setQuantity] = useState(1);

  const currentPrice = cake.hasOptions ? selectedOption.price : cake.price;

  const handleAddToCart = () => {
    const productToAdd = {
      // Уникальный ID, чтобы позиции с разным весом/вкусом не смешивались в один пункт в корзине
      id: cake.hasOptions ? `${cake.id}-${selectedOption.weight}-${selectedFilling}` : cake.id,
      baseId: cake.id,
      name: cake.name,
      image: cake.image,
      price: currentPrice,
      weight: cake.hasOptions ? selectedOption.weight : null,
      filling: cake.hasOptions ? selectedFilling : null,
    };

    // Добавляем выбранное количество штук
    for (let i = 0; i < quantity; i++) {
      addToCart(productToAdd);
    }

    setShowAdded(true);
    setIsModalOpen(false);
    setQuantity(1);
  };

  useEffect(() => {
    if (!showAdded) return;
    const timer = setTimeout(() => setShowAdded(false), 1800);
    return () => clearTimeout(timer);
  }, [showAdded]);

  return (
    <>
      {showAdded && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-[#3E2F29] px-4 py-3 text-sm font-semibold text-white shadow-xl">
          Добавлено в корзину
        </div>
      )}
      {/* КАРТОЧКА В КАТАЛОГЕ */}
      <div 
        onClick={() => setIsModalOpen(true)}
        className="bg-white rounded-2xl p-4 flex flex-col justify-between border border-[#EFE3D5]/60 shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer"
      >
        <div className="overflow-hidden rounded-xl mb-4">
          <img 
            src={cake.image} 
            alt={cake.name} 
            className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500" 
          />
        </div>
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-bold text-base leading-snug text-[#3E2F29] mb-1 group-hover:text-[#D4A396] transition-colors">
              {cake.name}
            </h3>
            <p className="font-semibold text-sm text-[#8C6D62]">
              {cake.hasOptions ? `от ${cake.options[0].price} сом` : `${cake.price} сом`}
            </p>
          </div>
        </div>
      </div>

      {/* МОДАЛЬНОЕ ОКНО ПОДРОБНОСТЕЙ ТОВАРА */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="absolute inset-0" onClick={() => setIsModalOpen(false)}></div>
          
          <div className="relative bg-[#FAF6F0] w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl grid md:grid-cols-2 z-10 max-h-[90vh] overflow-y-auto">
            
            {/* Левая сторона: Фото */}
            <div className="h-64 md:h-full relative">
              <img src={cake.image} alt={cake.name} className="w-full h-full object-cover" />
              <button 
                onClick={() => setIsModalOpen(false)} 
                className="absolute top-4 left-4 md:hidden bg-white/80 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm"
              >
                ✕
              </button>
            </div>

            {/* Правая сторона: Конструктор */}
            <div className="p-6 md:p-8 flex flex-col justify-between space-y-6">
              <div>
                <div className="hidden md:flex justify-end">
                  <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-[#3E2F29] text-xl transition-colors cursor-pointer">✕</button>
                </div>
                
                <h2 className="text-2xl font-bold text-[#3E2F29] mb-2">{cake.name}</h2>
                <p className="text-xl font-bold text-[#8C6D62] mb-4">{currentPrice * quantity} сом</p>
                
                <p className="text-xs text-[#5C4D46] opacity-80 leading-relaxed mb-6">
                  Наши десерты готовятся исключительно под заказ из свежих, натуральных ингредиентов высшего качества.
                </p>

                {cake.hasOptions ? (
                  <div className="space-y-4">
                    {/* Выбор Веса */}
                    <div>
                      <label className="block text-xs font-bold text-[#3E2F29] uppercase tracking-wider mb-1.5">Размер / Вес:</label>
                      <div className="flex gap-2">
                        {cake.options.map((opt) => (
                          <button
                            key={opt.weight}
                            onClick={() => setSelectedOption(opt)}
                            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                              selectedOption.weight === opt.weight
                                ? 'bg-[#3E2F29] text-white border-[#3E2F29]'
                                : 'bg-white text-[#5C4D46] border-[#EFE3D5] hover:border-[#D4A396]'
                            }`}
                          >
                            {opt.weight}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Выбор Вкуса */}
                    <div>
                      <label className="block text-xs font-bold text-[#3E2F29] uppercase tracking-wider mb-1.5">Доступные вкусы и начинки:</label>
                      <select
                        value={selectedFilling}
                        onChange={(e) => setSelectedFilling(e.target.value)}
                        className="w-full bg-white border border-[#EFE3D5] rounded-xl p-3 text-sm text-[#3E2F29] focus:outline-none focus:border-[#D4A396]"
                      >
                        {cake.fillings.map((filling) => (
                          <option key={filling} value={filling}>{filling}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                ) : (
                  // Вывод твоей кастомной картинки десерта из assets
                  <div className="flex items-start gap-3 bg-white p-3 rounded-xl border border-[#EFE3D5]/60 text-xs text-[#8C6D62]">
                    <img src={pastryIcon} alt="Десерт" className="w-5 h-5 shrink-0 mt-0.5 object-contain" />
                    <span>Стандартный классический вкус. Идеально к чаю или в подарок близким!</span>
                  </div>
                )}
              </div>

              {/* Счетчик количества и кнопка отправки в корзину */}
              <div className="space-y-4 pt-4 border-t border-[#EFE3D5]/60">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#3E2F29] uppercase tracking-wider">Количество:</span>
                  <div className="flex items-center gap-3 bg-white border border-[#EFE3D5] px-3 py-1.5 rounded-xl">
                    <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="text-lg font-bold text-[#8C6D62] hover:text-[#3E2F29] w-4">-</button>
                    <span className="text-sm font-semibold w-6 text-center text-[#3E2F29]">{quantity}</span>
                    <button onClick={() => setQuantity(q => q + 1)} className="text-lg font-bold text-[#8C6D62] hover:text-[#3E2F29] w-4">+</button>
                  </div>
                </div>

                <button onClick={handleAddToCart} className="w-full bg-[#D4A396] hover:bg-[#C29083] text-white font-bold py-3.5 rounded-xl transition-all duration-300 text-sm shadow-md shadow-[#D4A396]/10 cursor-pointer text-center">
                  Добавить в корзину • {currentPrice * quantity} сом
                </button>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
}