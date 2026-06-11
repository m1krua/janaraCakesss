import React, { useEffect, useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Catalog from './pages/Catalog';
import CartPage from './pages/CartPage';
import { useCart } from './context/CartProvider';
import { cakes } from './data/cakes';

// Импорт твоих кастомных SVG из папки assets
import carIcon from './assets/car.svg';
import priceIcon from './assets/price.svg';
import timeIcon from './assets/time.svg';
import cartIcon from './assets/cart.svg';
import logoIcon from './assets/janarracakeslogo.jpg';

function ScrollToHash() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  return null;
}

function HomePage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [prevIndex, setPrevIndex] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const slides = cakes;
  const slide = slides[currentSlide];

  const changeSlide = (newIndex) => {
    if (newIndex === currentSlide || isTransitioning) return;
    
    setPrevIndex(currentSlide);
    setCurrentSlide(newIndex);
    
    // ЭТОТ КУСОК ОЖИВЛЯЕТ АНИМАЦИЮ: даем браузеру 20мс, чтобы он зафиксировал смену картинок
    setTimeout(() => {
      setIsTransitioning(true);
    }, 20);
    
    // Закрываем анимацию через стандартные 740мс
    setTimeout(() => {
      setPrevIndex(null);
      setIsTransitioning(false);
    }, 740);
  };

  const prevSlide = () => {
    const newIndex = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
    changeSlide(newIndex);
  };

  const nextSlide = () => {
    const newIndex = currentSlide === slides.length - 1 ? 0 : currentSlide + 1;
    changeSlide(newIndex);
  };

  // Автоплей, который просто раз в 5 секунд дергает правильный changeSlide
  useEffect(() => {
    if (isPaused) return;

    const id = setInterval(() => {
      const newIndex = currentSlide === slides.length - 1 ? 0 : currentSlide + 1;
      changeSlide(newIndex);
    }, 5000);

    return () => clearInterval(id);
  }, [currentSlide, isPaused, slides.length]);
  

  
  return (

    <>
      {/* ГЛАВНЫЙ БЛОК (HERO) */}
      <main id="top" className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 order-2 md:order-1 text-center md:text-left">
          <h1 className="text-5xl md:text-6xl font-bold text-[#3E2F29] leading-tight">
            Janara.cakes
          </h1>
          <p className="text-xl md:text-2xl italic text-[#8C6D62] font-medium">
            Искусство создавать сладкие моменты
          </p>
          <p className="text-base text-[#5C4D46] max-w-md leading-relaxed mx-auto md:mx-0">
            Каждый десерт — это уникальная история, созданная вручную из натуральных ингредиентов для ваших самых важных праздников.
          </p>
          <p className="text-base text-[#5C4D46] max-w-md leading-relaxed mx-auto md:mx-0">
            Все торты, капкейки и свежую выпечку готовит один человек — мастер-рукодельница, которая печёт только маленькие партии вручную.
          </p>
          <div className="pt-4">
            <Link
              to="/cart"
              className="inline-block bg-[#D4A396] text-white font-semibold px-10 py-4 rounded-full hover:bg-[#C29083] transition-all duration-300 shadow-lg shadow-[#D4A396]/20 hover:shadow-xl active:scale-98"
            >
              Заказать торт
            </Link>
            <div className="mt-3 space-y-1 text-sm text-[#5C4D46] opacity-80">
              <p>Заказ принимается за 3-4 дня.</p>
              <p>Свадебные торты — за неделю.</p>
            </div>
          </div>
        </div>

        <div className="flex justify-center order-1 md:order-2 relative px-4">
          <div className="absolute w-72 h-72 sm:w-80 sm:h-80 bg-[#EFE3D5] rounded-full -z-10 blur-2xl opacity-60 top-10"></div>
          <img
            src="https://www.risocake.com.au/cdn/shop/files/9E1D5476-825E-43D5-82E7-49A1DB0DC76D.jpg?v=1752239781&width=3024"
            className="w-full max-w-sm sm:max-w-md md:max-w-none rounded-[2rem] shadow-2xl shadow-[#3E2F29]/10 object-cover h-[320px] sm:h-[380px] md:h-[480px] border-4 border-white"
            alt="Премиальный торт"
          />
        </div>
      </main>





      {/* СЛАЙД-ШОУ ТОРТОВ */}
      
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative overflow-hidden rounded-[2.5rem] shadow-[0_30px_80px_rgba(86,54,42,0.08)] group"
        >
          {/* Контейнер для картинок */}
          <div className="relative h-[460px] w-full">
            {prevIndex !== null && slides[prevIndex] && (
              <img
                src={slides[prevIndex].image}
                alt=""
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-800 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}
              />
            )}
            {slides[currentSlide] && (
              <img
                src={slides[currentSlide].image}
                alt=""
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-800 ${isTransitioning ? 'opacity-100' : prevIndex === null ? 'opacity-100' : 'opacity-0'}`}
              />
            )}
          </div>

          {/* Левая стрелка */}
          <button
            onClick={prevSlide}
            className="absolute left-5 top-1/2 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/30 text-[#3E2F29] shadow-md shadow-black/10 transition hover:-translate-x-0.5 hover:bg-white/60 backdrop-blur-sm z-20"
            aria-label="Предыдущий слайд"
          >
            ‹
          </button>

          {/* Правая стрелка */}
          <button
            onClick={nextSlide}
            className="absolute right-5 top-1/2 -translate-y-1/2 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/30 text-[#3E2F29] shadow-md shadow-black/10 transition hover:translate-x-0.5 hover:bg-white/60 backdrop-blur-sm z-20"
            aria-label="Следующий слайд"
          >
            ›
          </button>

          {/* Точки-индикаторы (теперь парят внизу внутри слайдера) */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-20 bg-black/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
            {slides.map((slideItem, index) => (
              <button
                key={slideItem.id || index}
                onClick={() => changeSlide(index)}
                className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${currentSlide === index ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/80'}`}
                aria-label={`Перейти к слайду ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>



      {/* О НАС */}
      <section id="about" className="scroll-mt-20 max-w-6xl mx-auto px-6 py-12 bg-white border border-[#EFE3D5] rounded-3xl shadow-sm mb-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-[#3E2F29] mb-4">О мастере</h2>
          <p className="text-base text-[#5C4D46] max-w-3xl mx-auto leading-relaxed">
            Здесь вы найдёте только свежие торты, капкейки и десерты, приготовленные вручную одним человеком. Каждая выпечка создаётся с вниманием к вкусу и внешнему виду, как в авторском видео.
          </p>
        </div>
      </section>

      {/* КАТАЛОГ С ФИЛЬТРАМИ */}
      <Catalog />

      {/* УСЛОВИЯ ДОСТАВКИ */}
      <section id="delivery" className="max-w-4xl mx-auto px-6 pb-24 mt-8">
        <div className="bg-white border border-[#EFE3D5] rounded-3xl p-8 md:p-12 text-center space-y-6 shadow-sm">
          <h2 className="text-3xl font-bold text-[#3E2F29]">Условия Доставки</h2>
          <div className="grid sm:grid-cols-3 gap-6 text-sm text-[#5C4D46] pt-4 border-t border-[#F5EDE4]">

            {/* Блок 1: Машинка доставки */}
            <div className="flex flex-col items-center space-y-2">
              <img src={carIcon} alt="Машинка" className="w-6 h-6 object-contain" />
              <p className="font-semibold text-[#3E2F29]">Бережно в авто</p>
              <p className="opacity-80">По всему городу и области</p>
            </div>

            {/* Блок 2: Стоимость */}
            <div className="flex flex-col items-center space-y-2 border-y sm:border-y-0 sm:border-x border-[#F5EDE4] py-4 sm:py-0">
              <img src={priceIcon} alt="Цена" className="w-6 h-6 object-contain" />
              <p className="font-semibold text-[#3E2F29]">Стоимость</p>
              <p className="opacity-80">300 сом (От 4000 сом — бесплатно)</p>
            </div>

            {/* Блок 3: Время работы */}
            <div className="flex flex-col items-center space-y-2">
              <img src={timeIcon} alt="Время" className="w-6 h-6 object-contain" />
              <p className="font-semibold text-[#3E2F29]">Время работы</p>
              <p className="opacity-80">Пн-Сб с 09:00 до 21:00</p>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}

export default function App() {
  const { totalItems, totalPrice } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F0] text-[#2D221E]">
      <header className="sticky top-0 bg-[#FAF6F0]/90 backdrop-blur-md z-40 border-b border-[#EFE3D5]/50">
        <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3 font-bold text-xl tracking-wide text-[#3E2F29] hover:opacity-80 transition">
            <img src={logoIcon} alt="Janara.cakes" className="w-10 h-10 rounded-full object-cover border border-[#EFE3D5]" />
            <span>Janara.cakes</span>
          </Link>

          <button
            onClick={() => setIsMenuOpen((open) => !open)}
            className="md:hidden inline-flex items-center justify-center rounded-full border border-[#D4A396]/40 bg-white/80 text-[#3E2F29] p-3 shadow-sm hover:bg-white transition"
            aria-label="Открыть меню"
          >
            <span className="text-xl font-bold">{isMenuOpen ? '×' : '☰'}</span>
          </button>

          <nav className="hidden md:flex gap-10 text-sm font-medium text-[#5C4D46]">
            <Link to="/" className="hover:text-[#D4A396] transition-colors">Главная</Link>
            <Link to="/#catalog" className="hover:text-[#D4A396] transition-colors">Торты</Link>
            <Link to="/#about" className="hover:text-[#D4A396] transition-colors">О нас</Link>
            <Link to="/#delivery" className="hover:text-[#D4A396] transition-colors">Доставка</Link>
          </nav>

          <Link
            to="/cart"
            className="hidden md:flex items-center gap-2 bg-[#3E2F29] text-[#FAF6F0] hover:bg-[#534037] px-5 py-2.5 rounded-full font-medium text-xs tracking-wider transition-all shadow-md group"
          >
            <img src={cartIcon} alt="Корзина" className="w-4 h-4 object-contain" />
            <span className="opacity-90">{totalItems} шт.</span>
            <span className="font-bold border-l border-white/20 pl-2">({totalPrice} сом)</span>
          </Link>
        </div>

        <div className={`${isMenuOpen ? 'block' : 'hidden'} md:hidden border-t border-[#EFE3D5]/60 bg-[#FAF6F0] px-6 py-4`}> 
          <div className="flex flex-col gap-3 text-sm font-medium text-[#5C4D46]">
            <Link onClick={() => setIsMenuOpen(false)} to="/" className="block rounded-xl px-3 py-2 hover:bg-[#F2E8DF]">Главная</Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/#catalog" className="block rounded-xl px-3 py-2 hover:bg-[#F2E8DF]">Торты</Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/#about" className="block rounded-xl px-3 py-2 hover:bg-[#F2E8DF]">О нас</Link>
            <Link onClick={() => setIsMenuOpen(false)} to="/#delivery" className="block rounded-xl px-3 py-2 hover:bg-[#F2E8DF]">Доставка</Link>
            <Link
              onClick={() => setIsMenuOpen(false)}
              to="/cart"
              className="inline-flex items-center gap-2 bg-[#3E2F29] text-[#FAF6F0] px-4 py-3 rounded-full font-medium text-xs tracking-wider transition-all shadow-md"
            >
              <img src={cartIcon} alt="Корзина" className="w-4 h-4 object-contain" />
              {totalItems} шт. ({totalPrice} сом)
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <ScrollToHash />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/cart" element={<CartPage />} />
        </Routes>
      </main>

      <footer className="bg-[#F5EDE4] text-[#5C4D46] border-t border-[#E8D9C6]">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="font-semibold text-[#3E2F29]">Контакты</p>
            <p className="mt-2">Instagram: <a href="https://instagram.com/janara.cakes" target="_blank" rel="noreferrer" className="text-[#D4A396] hover:text-[#C29083]">@janara.cakes</a></p>
            <p>Телефон: <a href="tel:+996501331063" className="text-[#D4A396] hover:text-[#C29083]">+996 501 331 063</a></p>
          </div>
          <div className="text-center md:text-right text-sm opacity-80">
            <p>© 2026 Janara.cakes</p>
            <p>Свежие торты, капкейки и свадебные торты ручной работы</p>
          </div>
        </div>
      </footer>
    </div>
  );
}