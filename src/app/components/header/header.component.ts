import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  constructor(
    public cartService: CartService,
    private router: Router
  ) {}

  getCartCount(): number {
    return this.cartService.getCartCount();
  }

  getCartTotal(): string {
    return this.cartService.getCartTotal().toFixed(2);
  }

  toggleCart() {
    this.router.navigate(['/cart']);
  }
}
