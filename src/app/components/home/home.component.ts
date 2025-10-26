import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  isAddingToCart = false;

  products: Product[] = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 99.99,
      description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      category: 'Electronics'
    },
    {
      id: 2,
      name: 'Smart Watch',
      price: 199.99,
      description: 'Advanced smartwatch with health monitoring, GPS, and water resistance.',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
      category: 'Electronics'
    },
    {
      id: 3,
      name: 'Coffee Maker',
      price: 79.99,
      description: 'Programmable coffee maker with built-in grinder and thermal carafe.',
      image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400',
      category: 'Kitchen'
    },
    {
      id: 4,
      name: 'Running Shoes',
      price: 129.99,
      description: 'Comfortable running shoes with responsive cushioning and breathable mesh.',
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
      category: 'Sports'
    },
    {
      id: 5,
      name: 'Laptop Backpack',
      price: 59.99,
      description: 'Durable laptop backpack with multiple compartments and USB charging port.',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
      category: 'Accessories'
    },
    {
      id: 6,
      name: 'Bluetooth Speaker',
      price: 49.99,
      description: 'Portable Bluetooth speaker with 360-degree sound and 12-hour battery.',
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400',
      category: 'Electronics'
    }
  ];

  constructor(private cartService: CartService) {}

  trackByProductId(index: number, product: Product): number {
    return product.id;
  }

  addToCart(product: Product) {
    this.isAddingToCart = true;
    
    // Simulate a brief loading state
    setTimeout(() => {
      this.cartService.addToCart(product);
      this.isAddingToCart = false;
    }, 300);
  }
}
