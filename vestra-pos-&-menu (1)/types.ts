
export enum AppView {
  MENU = 'menu',
  CART = 'cart',
  ADMIN = 'admin',
  PAYMENT = 'payment',
  SUCCESS = 'success',
  PROFILE = 'profile'
}

export interface UserProfile {
  name: string;
  email: string;
  balance: number;
  tier: string;
  isGuest: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'Food' | 'Drink' | 'Dessert';
  image: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  tableNumber: string | null;
  status: 'pending' | 'paid';
  timestamp: Date;
}

export interface Transaction {
  id: string;
  type: 'payment' | 'topup';
  amount: number;
  description: string;
  timestamp: Date;
}

export interface SalesRecord {
  date: string;
  amount: number;
  orders: number;
}
