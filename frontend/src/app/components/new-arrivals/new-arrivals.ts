import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductListItem } from '../../models/product.types';
import { Header } from "../header/header";
import { Footer } from "../footer/footer";
import { Rating } from "../rating/rating";
import { cartService } from '../../services/cart-Service';
import { UserService } from '../../services/user-service';
import { Productservice } from '../../services/productservice';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-arrivals',
  standalone: true,
  imports: [CommonModule, Header, Footer, Rating],
  templateUrl: './new-arrivals.html',
  styleUrl: './new-arrivals.css'
})
export class NewArrivals implements OnInit {
  products: ProductListItem[] = [];
  loading = true;
     constructor(
       private cartService: cartService, 
       private userService: UserService, 
       private productService: Productservice,
       private router: Router
     ) {}

     ngOnInit(): void {
       this.loadNewArrivals();
     }

     loadNewArrivals(): void {
       this.loading = true;
       this.productService.getProductsByCollection('New Arrivals').subscribe({
         next: (products) => {
           this.products = products;
           this.loading = false;
         },
         error: (error) => {
           console.error('Failed to load new arrivals:', error);
           this.loading = false;
         }
       });
     }

     onClick(product: ProductListItem): void {
         const currentUser = this.userService.getCurrentUser();
         if (currentUser) {
           this.cartService.addToCart(product, currentUser.id!).subscribe({
             next: (response) => {
               if (response.success) {
                 alert('Product added to cart!');
               }
             }
           });
         } else {
           alert('Please login to add items to cart');
         }
     }
}
