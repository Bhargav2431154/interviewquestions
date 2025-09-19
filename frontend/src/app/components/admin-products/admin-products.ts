import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AdminService } from '../../services/admin.service';
import { Productservice } from '../../services/productservice';
import { ProductListItem } from '../../models/product.types';

@Component({
  selector: 'app-admin-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-products.html',
  styleUrl: './admin-products.css'
})
export class AdminProducts implements OnInit {
  products: ProductListItem[] = [];
  filteredProducts: ProductListItem[] = [];
  searchTerm = '';
  selectedCategory = '';
  selectedStatus = '';
  showAddForm = false;
  showEditForm = false;
  editingProduct: ProductListItem | null = null;
  newProduct: any = {
    name: '',
    type: '',
    collection: '',
    gender: '',
    price: 0,
    stock: 0,
    description: '',
    imageUrl: '',
    rating: 4.0,
    status: 'ACTIVE'
  };
  categories = ['Shirts', 'T-Shirts', 'Jeans', 'Jackets', 'Shoes', 'Accessories', 'Dresses', 'Pants', 'Sweaters', 'Hoodies'];
  collections = ['Deal of the Day', 'New Arrivals', 'Sale', 'Premium', 'Casual', 'Sports'];

  constructor(
    private adminService: AdminService,
    private productService: Productservice
  ) {}

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProductList().subscribe({
      next: (products) => {
        this.products = products || [];
        this.applyFilters();
      },
      error: (error) => {
        console.error('Failed to load products:', error);
        this.products = [];
      }
    });
  }

  applyFilters() {
    if (this.selectedCategory) {
      this.productService.getProductsByCategory(this.selectedCategory).subscribe({
        next: (products) => {
          this.filteredProducts = products.filter(product => {
            const matchesSearch =
              !this.searchTerm ||
              product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
              (product.type && product.type.toLowerCase().includes(this.searchTerm.toLowerCase())) ||
              (product.collection && product.collection.toLowerCase().includes(this.searchTerm.toLowerCase()));
            const matchesStatus = !this.selectedStatus || product.status === this.selectedStatus;
            return matchesSearch && matchesStatus;
          });
        },
        error: () => {
          this.filteredProducts = [];
        }
      });
    } else {
      this.filteredProducts = this.products.filter(product => {
        const matchesSearch =
          !this.searchTerm ||
          product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
          (product.type && product.type.toLowerCase().includes(this.searchTerm.toLowerCase())) ||
          (product.collection && product.collection.toLowerCase().includes(this.searchTerm.toLowerCase()));
        const matchesStatus = !this.selectedStatus || product.status === this.selectedStatus;
        return matchesSearch && matchesStatus;
      });
    }
  }

  addProduct() {
    if (this.newProduct.name && this.newProduct.collection && this.newProduct.price > 0) {
      this.productService.addProduct(this.newProduct).subscribe({
        next: () => {
          alert('Product added successfully!');
          this.loadProducts();
          this.resetForm();
          this.showAddForm = false;
        },
        error: () => {
          alert('Failed to add product.');
        }
      });
    }
  }

  editProduct(product: ProductListItem) {
    this.editingProduct = { ...product };
    this.showEditForm = true;
  }

  updateProduct() {
    if (this.editingProduct) {
      const index = this.products.findIndex(p => p.id === this.editingProduct!.id);
      if (index !== -1) {
        this.products[index] = { ...this.editingProduct };
        this.applyFilters();
        alert('Product updated successfully! (Note: Backend integration needed for persistence)');
      }
      this.showEditForm = false;
      this.editingProduct = null;
    }
  }

  deleteProduct(id: string) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.products = this.products.filter(p => p.id !== id);
      this.applyFilters();
      alert('Product deleted successfully! (Note: Backend integration needed for persistence)');
    }
  }

  resetForm() {
    this.newProduct = {
      name: '',
      type: '',
      collection: '',
      gender: '',
      price: 0,
      stock: 0,
      description: '',
      imageUrl: '',
      rating: 4.0,
      status: 'ACTIVE'
    };
  }

  cancelEdit() {
    this.showEditForm = false;
    this.editingProduct = null;
  }

  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;
    img.src = 'https://via.placeholder.com/48x48?text=No+Image';
  }
}
