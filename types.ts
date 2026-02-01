
export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  unit: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  name: string;
  email: string;
}

export type Page = 'login' | 'signup' | 'home' | 'cart' | 'orders' | 'account';
