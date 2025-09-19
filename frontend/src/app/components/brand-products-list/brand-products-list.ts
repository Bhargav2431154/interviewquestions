import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { cartService } from '../../services/cart-Service';
import { TitleCasePipe } from '@angular/common';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { NgIf, NgForOf } from '@angular/common';
import { Rating } from '../rating/rating';

@Component({
  selector: 'app-brand-products-list',
  templateUrl: './brand-products-list.html',
  styleUrls: ['./brand-products-list.css'],
  imports: [TitleCasePipe, Header, Footer, NgIf, NgForOf, Rating]
})
export class BrandProductsList implements OnInit {
  brandName: string = '';
  products: any[] = [];
  loading = true;
  error = '';

  constructor(private route: ActivatedRoute, private http: HttpClient, private cartService: cartService) {}

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const param = params.get('brandName') || '';
      this.brandName = this.mapBrandParamToName(param);
      this.fetchProducts();
    });
  }

  mapBrandParamToName(param: string): string {
    switch (param.toLowerCase()) {
      case 'hm': return 'H&M';
      case 'zara': return 'Zara';
      case 'levis': return "Levi's";
      case 'jack-jones': return 'Jack & Jones';
      case 'roadster': return 'Roadster';
      default: return param;
    }
  }

  fetchProducts() {
    this.loading = true;
    this.http.get<any[]>(`/api/products/filter/brand/${encodeURIComponent(this.brandName)}`)
      .subscribe({
        next: data => {
          this.products = data;
          this.loading = false;
        },
        error: err => {
          console.error('Failed to load products:', err);
          this.error = 'Failed to load products.' + (err?.status ? ` (Status: ${err.status})` : '') + (err?.message ? ` - ${err.message}` : '');
          this.loading = false;
        }
      });
  }

  addToCart(product: any) {
    const userId = Number(localStorage.getItem('userId'));
    if (userId) {
      this.cartService.addToCart(product, userId);
    } else {
      alert('User not logged in. Please log in to add to cart.');
    }
  }

  trackById(index: number, item: any) {
    return item.id;
  }
}
