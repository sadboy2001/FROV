import { Product } from '../types';

export const products: Product[] = [
  // Фрукты
  { id: 'apple', name: 'Яблоки', emoji: '🍎', category: 'fruits', price: 120, unit: 'кг', minQty: 0.5, step: 0.5 },
  { id: 'banana', name: 'Бананы', emoji: '🍌', category: 'fruits', price: 90, unit: 'кг', minQty: 0.5, step: 0.5 },
  { id: 'orange', name: 'Апельсины', emoji: '🍊', category: 'fruits', price: 150, unit: 'кг', minQty: 0.5, step: 0.5 },
  { id: 'lemon', name: 'Лимоны', emoji: '🍋', category: 'fruits', price: 180, unit: 'кг', minQty: 0.5, step: 0.5 },
  { id: 'pear', name: 'Груши', emoji: '🍐', category: 'fruits', price: 160, unit: 'кг', minQty: 0.5, step: 0.5 },
  { id: 'mango', name: 'Манго', emoji: '🥭', category: 'fruits', price: 350, unit: 'кг', minQty: 0.5, step: 0.5 },
  { id: 'peach', name: 'Персики', emoji: '🍑', category: 'fruits', price: 250, unit: 'кг', minQty: 0.5, step: 0.5 },
  { id: 'grape', name: 'Виноград', emoji: '🍇', category: 'fruits', price: 220, unit: 'кг', minQty: 0.5, step: 0.5 },
  { id: 'kiwi', name: 'Киви', emoji: '🥝', category: 'fruits', price: 200, unit: 'кг', minQty: 0.5, step: 0.5 },

  // Овощи
  { id: 'tomato', name: 'Помидоры', emoji: '🍅', category: 'vegetables', price: 180, unit: 'кг', minQty: 0.5, step: 0.5 },
  { id: 'cucumber', name: 'Огурцы', emoji: '🥒', category: 'vegetables', price: 120, unit: 'кг', minQty: 0.5, step: 0.5 },
  { id: 'carrot', name: 'Морковь', emoji: '🥕', category: 'vegetables', price: 60, unit: 'кг', minQty: 0.5, step: 0.5 },
  { id: 'potato', name: 'Картофель', emoji: '🥔', category: 'vegetables', price: 45, unit: 'кг', minQty: 1, step: 0.5 },
  { id: 'pepper', name: 'Перец', emoji: '🌶️', category: 'vegetables', price: 250, unit: 'кг', minQty: 0.5, step: 0.5 },
  { id: 'onion', name: 'Лук', emoji: '🧅', category: 'vegetables', price: 40, unit: 'кг', minQty: 0.5, step: 0.5 },
  { id: 'garlic', name: 'Чеснок', emoji: '🧄', category: 'vegetables', price: 300, unit: 'кг', minQty: 0.5, step: 0.5 },
  { id: 'corn', name: 'Кукуруза', emoji: '🌽', category: 'vegetables', price: 80, unit: 'шт', minQty: 1, step: 1 },
  { id: 'eggplant', name: 'Баклажаны', emoji: '🍆', category: 'vegetables', price: 160, unit: 'кг', minQty: 0.5, step: 0.5 },
  { id: 'broccoli', name: 'Брокколи', emoji: '🥦', category: 'vegetables', price: 200, unit: 'кг', minQty: 0.5, step: 0.5 },

  // Ягоды
  { id: 'strawberry', name: 'Клубника', emoji: '🍓', category: 'berries', price: 400, unit: 'кг', minQty: 0.5, step: 0.5 },
  { id: 'cherry', name: 'Черешня', emoji: '🍒', category: 'berries', price: 350, unit: 'кг', minQty: 0.5, step: 0.5 },
  { id: 'watermelon', name: 'Арбуз', emoji: '🍉', category: 'berries', price: 50, unit: 'кг', minQty: 2, step: 1 },
  { id: 'blueberry', name: 'Голубика', emoji: '🫐', category: 'berries', price: 600, unit: 'кг', minQty: 0.25, step: 0.25 },

  // Зелень
  { id: 'lettuce', name: 'Салат', emoji: '🥬', category: 'greens', price: 80, unit: 'пучок', minQty: 1, step: 1 },
  { id: 'avocado', name: 'Авокадо', emoji: '🥑', category: 'greens', price: 200, unit: 'шт', minQty: 1, step: 1 },
  { id: 'herb', name: 'Укроп/Петрушка', emoji: '🌿', category: 'greens', price: 50, unit: 'пучок', minQty: 1, step: 1 },
];

export const categories = [
  { id: 'all' as const, name: 'Все', emoji: '🛒' },
  { id: 'fruits' as const, name: 'Фрукты', emoji: '🍎' },
  { id: 'vegetables' as const, name: 'Овощи', emoji: '🥕' },
  { id: 'berries' as const, name: 'Ягоды', emoji: '🍓' },
  { id: 'greens' as const, name: 'Зелень', emoji: '🥬' },
];
