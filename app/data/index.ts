export interface Toy {
  id: number;
  name: string;
  price: number;
  oldPrice?: number;
  category: string;
  emoji: string;
  rating: number;
  reviews: number;
  age: string;
  description: string;
  color: string;
  badge?: string;
}

export interface Park {
  id: number;
  name: string;
  city: string;
  emoji: string;
  rating: number;
  description: string;
  features: string[];
  color: string;
  image: string;
}

export const toys: Toy[] = [
  {
    id: 1,
    name: "Конструктор LEGO City",
    price: 2490,
    oldPrice: 3200,
    category: "Конструкторы",
    emoji: "🧱",
    rating: 4.9,
    reviews: 342,
    age: "6-12 лет",
    description: "Строй свой город мечты! 500+ деталей, инструкция в комплекте",
    color: "#FF6B35",
    badge: "🔥 Хит продаж"
  },
  {
    id: 2,
    name: "Интерактивная кукла",
    price: 1890,
    category: "Куклы",
    emoji: "🪆",
    rating: 4.7,
    reviews: 218,
    age: "3-8 лет",
    description: "Говорит, смеётся и поёт! 50 фраз и 10 песенок",
    color: "#FF69B4",
    badge: "⭐ Новинка"
  },
  {
    id: 3,
    name: "Радиоуправляемая машина",
    price: 3200,
    oldPrice: 4000,
    category: "Транспорт",
    emoji: "🚗",
    rating: 4.8,
    reviews: 189,
    age: "7-14 лет",
    description: "Скорость до 25 км/ч, полный привод, работает на улице",
    color: "#4ECDC4",
    badge: "🏎️ Суперскорость"
  },
  {
    id: 4,
    name: "Набор юного художника",
    price: 890,
    category: "Творчество",
    emoji: "🎨",
    rating: 4.6,
    reviews: 156,
    age: "4-10 лет",
    description: "120 цветов, холст, мольберт и кисти в красивой коробке",
    color: "#A855F7",
  },
  {
    id: 5,
    name: "Плюшевый медвежонок",
    price: 1290,
    category: "Мягкие игрушки",
    emoji: "🧸",
    rating: 5.0,
    reviews: 412,
    age: "0-99 лет",
    description: "Мягкий, уютный, гипоаллергенный. Твой лучший друг навсегда",
    color: "#F59E0B",
    badge: "💛 Любимчик"
  },
  {
    id: 6,
    name: "Настольная игра «Монополия Детская»",
    price: 1590,
    oldPrice: 2100,
    category: "Настольные игры",
    emoji: "🎲",
    rating: 4.8,
    reviews: 267,
    age: "5-12 лет",
    description: "Упрощённые правила, яркие фигурки, веселье для всей семьи",
    color: "#22C55E",
    badge: "👨‍👩‍👧 Для семьи"
  },
  {
    id: 7,
    name: "Детская гитара",
    price: 2100,
    category: "Музыка",
    emoji: "🎸",
    rating: 4.5,
    reviews: 98,
    age: "6-14 лет",
    description: "Настоящие струны, красивый дизайн. Первые шаги в музыке!",
    color: "#EF4444",
  },
  {
    id: 8,
    name: "Телескоп для детей",
    price: 3800,
    oldPrice: 5000,
    category: "Наука",
    emoji: "🔭",
    rating: 4.9,
    reviews: 134,
    age: "8-16 лет",
    description: "Увеличение 70x, видны кратеры Луны и кольца Сатурна!",
    color: "#1D4ED8",
    badge: "🌟 Топ выбор"
  },
];

export const parks: Park[] = [
  {
    id: 1,
    name: "Диснейленд Париж",
    city: "Париж, Франция",
    emoji: "🏰",
    rating: 4.9,
    description: "Самый волшебный парк мира! Встреча с Микки Маусом, замок принцессы и 50+ аттракционов для всей семьи",
    features: ["🎢 Горки", "🎡 Колесо", "🎭 Шоу", "🍦 Кафе"],
    color: "#FF6B35",
    image: "🏰"
  },
  {
    id: 2,
    name: "LEGOLAND",
    city: "Биллунд, Дания",
    emoji: "🧱",
    rating: 4.8,
    description: "Город из миллионов кубиков LEGO! Можно строить, играть и кататься на уникальных аттракционах",
    features: ["🧱 Строительство", "🎠 Аттракционы", "🏗️ Мастерские", "🎪 Шоу"],
    color: "#4ECDC4",
    image: "🧱"
  },
  {
    id: 3,
    name: "Universal Studios",
    city: "Орландо, США",
    emoji: "🎬",
    rating: 4.9,
    description: "Мир Гарри Поттера, Миньоны, Человек-паук — всё в одном парке! Незабываемые приключения",
    features: ["⚡ Гарри Поттер", "🕷️ Человек-паук", "🍌 Миньоны", "🎠 Горки"],
    color: "#A855F7",
    image: "🎬"
  },
  {
    id: 4,
    name: "Парк Горького",
    city: "Москва, Россия",
    emoji: "🌳",
    rating: 4.6,
    description: "Огромный зелёный парк с велосипедными дорожками, аттракционами и уютными кафе прямо на берегу реки",
    features: ["🚴 Велодорожки", "⛸️ Каток зимой", "🛝 Площадки", "☕ Кафе"],
    color: "#22C55E",
    image: "🌳"
  },
  {
    id: 5,
    name: "MotionGate Dubai",
    city: "Дубай, ОАЭ",
    emoji: "🎠",
    rating: 4.8,
    description: "Захватывающий тематический парк с аттракционами по мотивам популярных фильмов. Идеально для детей!",
    features: ["🎢 Горки", "🎭 Представления", "💦 Водные горки", "🍕 Рестораны"],
    color: "#F59E0B",
    image: "🎠"
  },
  {
    id: 6,
    name: "Singapore Zoo",
    city: "Сингапур",
    emoji: "🦁",
    rating: 4.9,
    description: "Один из лучших зоопарков мира — животные живут в открытых вольерах без клеток. Можно покормить жирафа!",
    features: ["🦒 Жирафы", "🐘 Слоны", "🦁 Львы", "🦜 Птицы"],
    color: "#EF4444",
    image: "🦁"
  },
];

export const categories = ["Все", "Конструкторы", "Куклы", "Транспорт", "Творчество", "Мягкие игрушки", "Настольные игры", "Музыка", "Наука"];
