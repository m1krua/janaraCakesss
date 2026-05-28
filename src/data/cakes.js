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
    name: "Шоколадный капкейк",
    price: 220,
    category: "cupcakes",
    image: "https://i.pinimg.com/736x/2b/e2/ee/2be2ee3fe10ff92c479bc477070677fa.jpg",
    hasOptions: false
  },
  {
    id: 3,
    name: "Капкейк Ванильный",
    price: 180,
    category: "cupcakes",
    image: "https://i.pinimg.com/736x/6a/5a/ef/6a5aeff8a2dc08cd49cc8477119f5dad.jpg",
    hasOptions: false
  },
  {
    id: 4,
    name: "Белый свадебный торт двух ярусовый",
    price: 450,
    category: "wedding",
    image: "https://chocolate-crumb.ru/wp-content/uploads/2024/05/belyj-svadebnyj-tort-dvuhyarusnyj-spb.jpg",
    hasOptions: false
  }
];