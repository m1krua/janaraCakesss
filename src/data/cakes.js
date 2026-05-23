export const cakes = [
  {
    id: 1,
    name: "Торт Малиновое Счастье",
    category: "cakes",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1200&q=90",
    // Добавляем опции для тортов
    hasOptions: true, 
    fillings: ["Малиновый мусс", "Шоколадный трюфель"],
    options: [
      { weight: "1.5 кг", price: 3500 },
      { weight: "2.5 кг", price: 5500 }
    ]
  },
  {
    id: 2,
    name: "Эклер Классический",
    price: 220,
    category: "cupcakes",
    image: "https://images.unsplash.com/photo-1603532648955-039310d9ed75?auto=format&fit=crop&w=1200&q=90",
    hasOptions: false
  },
  {
    id: 3,
    name: "Капкейк Ванильный",
    price: 180,
    category: "cupcakes",
    image: "https://images.unsplash.com/photo-1576618148400-f54bed99fcfd?auto=format&fit=crop&w=1200&q=90",
    hasOptions: false
  },
  {
    id: 4,
    name: "Пирожное Медовик",
    price: 450,
    category: "cupcakes",
    image: "https://images.unsplash.com/photo-1603532648955-039310d9ed75?auto=format&fit=crop&w=1200&q=90",
    hasOptions: false
  }
];