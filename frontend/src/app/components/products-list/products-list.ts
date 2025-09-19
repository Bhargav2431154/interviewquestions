import { Component, OnInit } from '@angular/core';
import { Productservice } from '../../services/productservice';
import { ProductListItem } from '../../models/product.types';
import { CurrencyPipe, CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Rating } from '../rating/rating';
import { Router } from '@angular/router';
import { cartService } from '../../services/cart-Service';
import { ProductDetailComponent } from '../product-detail/product-detail';
import { UserService } from '../../services/user-service';
import { LoadingComponent } from '../loading/loading';

@Component({
  selector: 'app-products-list',
  standalone: true,
  templateUrl: './products-list.html',
  styleUrls: ['./products-list.css'],
  imports: [CurrencyPipe, Rating, FormsModule, CommonModule, ProductDetailComponent, LoadingComponent],
  providers: [Productservice]
})
export class ProductsList implements OnInit {
  products: ProductListItem[] = [];
  filteredProducts: ProductListItem[] = [];
  selectedProduct: ProductListItem | null = null;
  loading = true;

  searchTerm: string = '';
  selectedCollection: string = 'All';
  selectedType: string = 'All';
  selectedGender: string = 'All';

  collections: string[] = ['All', 'New Arrivals', 'Sale', 'Deal of the Day', 'Best Seller'];
  types: string[] = ['All', 'Shirts', 'T-Shirts', 'Trousers', 'Accessories'];
  genders: string[] = ['All', 'Men', 'Women'];

  constructor(
    private productService: Productservice, 
    private router: Router, 
    private cartService: cartService,
    private userService: UserService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.loading = true;
    this.productService.getProductList().subscribe({
      next: (products) => {
        this.products = products;
        this.filteredProducts = [...this.products];
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load products:', error);
        this.loading = false;
      }
    });
  }

  onProductClick(product: ProductListItem): void {
    this.selectedProduct = product;
  }

  addToCart(product: ProductListItem): void {
    const currentUser = this.userService.getCurrentUser();
    if (!currentUser) {
      alert('Please login to add items to cart');
      this.router.navigate(['/login']);
      return;
    }

    this.cartService.addToCart(product, currentUser.id!).subscribe({
      next: (response) => {
        if (response.success) {
          alert('Product added to cart successfully!');
          this.router.navigate(['/home/cart']);
        } else {
          alert(response.message || 'Failed to add product to cart');
        }
      },
      error: (error) => {
        console.error('Add to cart error:', error);
        alert('Failed to add product to cart');
      }
    });
  }

  closeDetail(): void {
    this.selectedProduct = null;
  }

  onSearch(): void {
    if (this.searchTerm.trim()) {
      this.loading = true;
      this.productService.searchProducts(this.searchTerm).subscribe({
        next: (products) => {
          this.products = products;
          this.filteredProducts = [...this.products];
          this.loading = false;
        },
        error: (error) => {
          console.error('Search failed:', error);
          this.applyFilters();
          this.loading = false;
        }
      });
    } else {
      this.applyFilters();
    }
  }

  onCollectionChange(collection: string): void {
    this.selectedCollection = collection;
    this.applyFilters();
  }

  onTypeChange(type: string): void {
    this.selectedType = type;
    if (type !== 'All') {
      this.loadProductsByCategory(type);
    } else {
      this.loadProducts();
    }
  }

  onGenderChange(gender: string): void {
    this.selectedGender = gender;
    if (gender !== 'All') {
      this.loadProductsByGender(gender);
    } else {
      this.loadProducts();
    }
  }

  loadProductsByCategory(category: string): void {
    this.loading = true;
    this.productService.getProductsByCategory(category).subscribe({
      next: (products) => {
        this.products = products;
        this.applyFilters();
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load products by category:', error);
        this.loading = false;
      }
    });
  }

  loadProductsByGender(gender: string): void {
    this.loading = true;
    this.productService.getProductsByGender(gender).subscribe({
      next: (products) => {
        this.products = products;
        this.applyFilters();
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load products by gender:', error);
        this.loading = false;
      }
    });
  }

  applyFilters(): void {
    this.filteredProducts = this.products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesCollection = this.selectedCollection === 'All' || product.collection === this.selectedCollection;
      const matchesType = this.selectedType === 'All' || product.type === this.selectedType;
      const matchesGender = this.selectedGender === 'All' || product.gender === this.selectedGender;
      return matchesSearch && matchesCollection && matchesType && matchesGender;
    });
  }

  trackByProduct(index: number, product: ProductListItem): string {
    return product.id;
  }
}
