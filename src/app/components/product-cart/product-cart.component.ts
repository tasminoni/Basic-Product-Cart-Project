import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService, CartItem } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-cart.component.html',
  styleUrl: './product-cart.component.scss'
})
export class ProductCartComponent {
  constructor(
    private cartService: CartService,
    private router: Router
  ) {}

  getCartItems(): CartItem[] {
    return this.cartService.getCartItems()();
  }

  getTotalItems(): number {
    return this.cartService.getCartCount();
  }

  getTotalPrice(): string {
    return this.cartService.getCartTotal().toFixed(2);
  }

  trackByProductId(index: number, item: CartItem): number {
    return item.product.id;
  }

  increaseQuantity(productId: number): void {
    const item = this.getCartItems().find(item => item.product.id === productId);
    if (item) {
      this.cartService.updateQuantity(productId, item.quantity + 1);
    }
  }

  decreaseQuantity(productId: number): void {
    const item = this.getCartItems().find(item => item.product.id === productId);
    if (item && item.quantity > 1) {
      this.cartService.updateQuantity(productId, item.quantity - 1);
    }
  }

  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }

  clearCart(): void {
    this.cartService.clearCart();
  }

  goToHome(): void {
    this.router.navigate(['/']);
  }

  checkout(): void {
    // This could be expanded to show a checkout page or process
    alert('Checkout functionality would be implemented here!');
  }
}
