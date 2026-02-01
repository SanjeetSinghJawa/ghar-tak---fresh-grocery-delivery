
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem, Product } from '../../types';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = new BehaviorSubject<CartItem[]>([]);
  cartItems$ = this.cartItems.asObservable();

  addToCart(product: Product) {
    const current = this.cartItems.value;
    const existing = current.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
      this.cartItems.next([...current]);
    } else {
      this.cartItems.next([...current, { ...product, quantity: 1 }]);
    }
  }

  updateQuantity(id: string, delta: number) {
    let current = this.cartItems.value;
    current = current.map(item => {
      if (item.id === id) {
        return { ...item, quantity: Math.max(0, item.quantity + delta) };
      }
      return item;
    }).filter(item => item.quantity > 0);
    this.cartItems.next(current);
  }

  get totalItems() {
    return this.cartItems.value.reduce((acc, item) => acc + item.quantity, 0);
  }

  get subtotal() {
    return this.cartItems.value.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }
}
