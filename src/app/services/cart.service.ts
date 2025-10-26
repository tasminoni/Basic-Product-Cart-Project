import { Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';

export interface CartItem {
  product: Product;
  quantity: number;
}

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cartItems = signal<CartItem[]>([]);

  getCartItems() {
    return this.cartItems.asReadonly();
  }

  getCartCount() {
    return this.cartItems().reduce((total, item) => total + item.quantity, 0);
  }

  getCartTotal() {
    return this.cartItems().reduce((total, item) => total + (item.product.price * item.quantity), 0);
  }

  addToCart(product: Product) {
    const currentItems = this.cartItems();
    const existingItem = currentItems.find(item => item.product.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
      this.cartItems.set([...currentItems]);
    } else {
      this.cartItems.set([...currentItems, { product, quantity: 1 }]);
    }
  }

  removeFromCart(productId: number) {
    const currentItems = this.cartItems();
    const filteredItems = currentItems.filter(item => item.product.id !== productId);
    this.cartItems.set(filteredItems);
  }

  updateQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }

    const currentItems = this.cartItems();
    const updatedItems = currentItems.map(item => 
      item.product.id === productId ? { ...item, quantity } : item
    );
    this.cartItems.set(updatedItems);
  }

  clearCart() {
    this.cartItems.set([]);
  }
}
