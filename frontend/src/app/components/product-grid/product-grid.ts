import { cartService } from './../../services/cart-Service';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Productservice } from '../../services/productservice';
import { ProductListItem } from '../../models/product.types';
import { UserService } from '../../services/user-service';

@Component({
  selector: 'app-product-grid',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-grid.html',
  styleUrl: './product-grid.css'
})
export class ProductGrid implements OnInit {
  products: any[] = [];
  loading = true;
  error: string | null = null;

  constructor(
    private productService: Productservice,
    private cartService: cartService,
    private userService: UserService
  ) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.error = null;

    this.productService.getProductList().subscribe({
      next: (products: ProductListItem[]) => {
        this.products = products.map(product => ({
          id: product.id,
          image: product.imageUrl,
          link: '/products-page',
          brand: product.name,
          originalPrice: product.originalPrice || product.price * 1.5,
          discountedPrice: product.price,
          product: product
        }));
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load products:', error);
        this.error = 'Failed to load products. Please try again.';
        this.loading = false;
      }
    });
  }

  retryLoad(): void {
    this.loadProducts();
  }

  addToCart(product: any): void {
    const currentUser = this.userService.getCurrentUser();
    const userId = Number(currentUser?.id);
    if (!currentUser || isNaN(userId)) {
      alert('Please login to add items to your cart.');
      return;
    }
    this.cartService.addToCart(product, userId).subscribe({
      next: (res) => {
        if (res.success) {
          alert('Product added to cart!');
        } else {
          alert('Failed to add product to cart.');
        }
      },
      error: () => {
        alert('Failed to add product to cart.');
      }
    });
  }
}
