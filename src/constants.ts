import { MenuItem } from './types';

export const BREAKFAST_MENU: MenuItem[] = [
  { id: 'b1', name: "English Breakfast", price: "R90", numericPrice: 90, description: "Egg, cherry tomatoes, macon, sausage, mushrooms", category: 'breakfast' },
  { id: 'b2', name: "English Breakfast Deluxe", price: "R105", numericPrice: 105, description: "2 eggs, cherry tomatoes, macon, 3 sausages, mushrooms", category: 'breakfast' },
  { id: 'b3', name: "French Toast", price: "R75", numericPrice: 75, description: "Caramelised banana & nuts, macon, egg & cheese", category: 'breakfast' },
  { id: 'b4', name: "Scrambled Egg & Mushroom", price: "R39", numericPrice: 39, description: "2 scrambled eggs & 4 mushrooms, sliced and mixed", category: 'breakfast' },
  { id: 'b5', name: "Omelette with Macon", price: "R90", numericPrice: 90, description: "3 eggs, 2 macon, mushrooms, spinach, peppers & cheese", category: 'breakfast' },
];

export const HOT_BEVERAGES: MenuItem[] = [
  { id: 'h1', name: "Ceylon Tea", price: "R25", numericPrice: 25, category: 'hot' },
  { id: 'h2', name: "Rooibos", price: "R25", numericPrice: 25, category: 'hot' },
  { id: 'h3', name: "Chai", price: "R25", numericPrice: 25, category: 'hot' },
  { id: 'h4', name: "Chai Latte", price: "R30", numericPrice: 30, category: 'hot' },
  { id: 'h5', name: "Latte", price: "R35", numericPrice: 35, category: 'hot' }, // Placeholder price
];

export const COLD_BEVERAGES: MenuItem[] = [
  { id: 'c1', name: "Coffee Shake", price: "R58", numericPrice: 58, description: "Ice cream & coffee blended", category: 'cold' },
  { id: 'c2', name: "Iced Coffee (S)", price: "R35", numericPrice: 35, category: 'cold' },
  { id: 'c3', name: "Iced Coffee (L)", price: "R40", numericPrice: 40, category: 'cold' },
  { id: 'c4', name: "Lipton Iced Tea (S)", price: "R25", numericPrice: 25, category: 'cold' },
  { id: 'c5', name: "Lipton Iced Tea (L)", price: "R28", numericPrice: 28, category: 'cold' },
  { id: 'c6', name: "Juice", price: "R20", numericPrice: 20, description: "Apple, Orange, Berry, Fruit Punch, Mango", category: 'cold' },
  { id: 'c7', name: "Mango Mojito", price: "R30", numericPrice: 30, category: 'cold' },
  { id: 'c8', name: "Smoothie - Pineapple", price: "R50", numericPrice: 50, category: 'cold' },
  { id: 'c9', name: "Smoothie - Peanut Butter", price: "R55", numericPrice: 55, category: 'cold' },
  { id: 'c10', name: "Smoothie - Banana", price: "R50", numericPrice: 50, category: 'cold' },
  { id: 'c11', name: "Smoothie - Mixed Berry", price: "R50", numericPrice: 50, category: 'cold' },
  { id: 'c12', name: "Smoothie - Vanilla", price: "R45", numericPrice: 45, category: 'cold' },
  { id: 'c13', name: "Smoothie - Strawberry", price: "R50", numericPrice: 50, category: 'cold' },
  { id: 'c14', name: "Water (Still)", price: "R12", numericPrice: 12, category: 'cold' },
  { id: 'c15', name: "Water (Sparkling)", price: "R18", numericPrice: 18, category: 'cold' },
];

export const FULL_MENU = [...BREAKFAST_MENU, ...HOT_BEVERAGES, ...COLD_BEVERAGES];
export const MENU = FULL_MENU;

export const WHATSAPP_NUMBER = process.env.WHATSAPP_NUMBER || '27782171542';
export const GOOGLE_MAPS_KEY = process.env.GOOGLE_MAPS_PLATFORM_KEY || '';
