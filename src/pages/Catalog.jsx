import React, { useState } from 'react';
import { cakes } from '../data/cakes'; 
import CakeCard from '../components/CakeCard'; 

export default function Catalog() {
  // Состояние для хранения выбранной категории (по умолчанию 'all' — Все)
  const [activeCategory, setActiveCategory] = useState('all');

  // Список категорий для кнопок
  const categories = [
    { id: 'all', name: 'Все десерты' },
    { id: 'cakes', name: 'Торты' },
    { id: 'cupcakes', name: 'Капкейки' },
    { id: 'wedding', name: 'Свадебные' }
  ];

  // Фильтруем массив в зависимости от того, какая кнопка нажата
  const filteredCakes = activeCategory === 'all' 
    ? cakes 
    : cakes.filter(cake => cake.category === activeCategory);

  return (
    <section id="catalog" className="max-w-6xl mx-auto px-6 py-16">
      <h2 className="text-4xl font-bold text-center text-[#3E2F29] mb-8">Наши Шедевры</h2>
      
      {/* КНОПКИ ФИЛЬТРАЦИИ */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-6 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer border ${
              activeCategory === cat.id
                ? 'bg-[#3E2F29] text-[#FAF6F0] border-[#3E2F29] shadow-md'
                : 'bg-white text-[#5C4D46] border-[#EFE3D5] hover:border-[#D4A396]'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>
      
      {/* СЕТКА ТОВАРОВ */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {filteredCakes.map((cake) => (
          <CakeCard key={cake.id} cake={cake} />
        ))}
      </div>

      {/* Если в категории ничего нет */}
      {filteredCakes.length === 0 && (
        <p className="text-center text-[#5C4D46] opacity-60 py-12">В этой категории пока нет товаров 🧁</p>
      )}
    </section>
  );
}