import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

export interface Product {
  id: number;
  image: string;
  name: string;
  category: string;
  brand?: string;
  price: number;
  stock: number;
  status: 'Active' | 'Inactive' | 'Out of Stock';
  description?: string;
  createdAt?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl = environment.apiUrl + '/admin/products';
  private productsSubject = new BehaviorSubject<Product[]>([]);
  productsChanged$ = this.productsSubject.asObservable();

  constructor(private http: HttpClient) {
    this.loadProducts();
  }

  private loadProducts(): void {
    this.http.get<Product[]>(`${this.apiUrl}/all`).subscribe({
      next: (products) => this.productsSubject.next(products),
      error: (error) => console.error('Failed to load products:', error)
    });
  }

  getProducts(): Observable<Product[]> {
    return this.productsSubject.asObservable();
  }

  getProductById(id: number): Observable<Product | undefined> {
    return this.http.get<Product>(`${environment.apiUrl}/products/${id}`);
  }

  updateProductCategory(productId: number, category: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/update-category`, { productId, category });
  }

  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/category/${category}`);
  }

  refreshProducts(): void {
    this.loadProducts();
  }
}
