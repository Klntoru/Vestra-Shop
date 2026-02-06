
import { MenuItem } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Truffle Wagyu Burger',
    description: 'Premium Wagyu beef patty with black truffle aioli and caramelized onions.',
    price: 125000,
    category: 'Food',
    image: 'https://picsum.photos/seed/burger/400/300'
  },
  {
    id: '2',
    name: 'Iced Matcha Latte',
    description: 'Ceremonial grade Uji matcha with fresh milk and a hint of vanilla.',
    price: 45000,
    category: 'Drink',
    image: 'https://picsum.photos/seed/matcha/400/300'
  },
  {
    id: '3',
    name: 'Grilled Salmon Bowl',
    description: 'Atlantic salmon, quinoa, avocado, and edamame with sesame ginger dressing.',
    price: 95000,
    category: 'Food',
    image: 'https://picsum.photos/seed/salmon/400/300'
  },
  {
    id: '4',
    name: 'Espresso Martini',
    description: 'Freshly pulled espresso with premium vodka and coffee liqueur.',
    price: 85000,
    category: 'Drink',
    image: 'https://picsum.photos/seed/cocktail/400/300'
  },
  {
    id: '5',
    name: 'Classic Tiramisu',
    description: 'Authentic Italian dessert with mascarpone and espresso-soaked ladyfingers.',
    price: 55000,
    category: 'Dessert',
    image: 'https://picsum.photos/seed/tiramisu/400/300'
  },
  {
    id: '6',
    name: 'Beef Rendang Tacos',
    description: 'Slow-cooked traditional rendang served in crispy corn shells.',
    price: 75000,
    category: 'Food',
    image: 'https://picsum.photos/seed/tacos/400/300'
  }
];

export const MOCK_SALES_DATA = [
  { date: 'Mon', amount: 2400000, orders: 32 },
  { date: 'Tue', amount: 1800000, orders: 24 },
  { date: 'Wed', amount: 3200000, orders: 41 },
  { date: 'Thu', amount: 2100000, orders: 28 },
  { date: 'Fri', amount: 4500000, orders: 55 },
  { date: 'Sat', amount: 6200000, orders: 72 },
  { date: 'Sun', amount: 5800000, orders: 68 },
];
