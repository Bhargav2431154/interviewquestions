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
  selector: 'app-deals-of-the-day',
  standalone: true,
  imports: [CommonModule, Header, Footer, Rating],
  templateUrl: './deals-of-the-day.html',
  styleUrl: './deals-of-the-day.css'
})
export class DealsOfTheDay implements OnInit {
    products: ProductListItem[] = [];
    loading = true;
     constructor(
       private cartService: cartService, 
       private userService: UserService, 
       private productService: Productservice,
       private router: Router
     ) {}

     ngOnInit(): void {
       this.loadDealsOfTheDay();
     }

     loadDealsOfTheDay(): void {
       this.loading = true;
       this.productService.getProductsByCollection('Deal of the Day').subscribe({
         next: (products) => {
           this.products = products;
           this.loading = false;
         },
         error: (error) => {
           console.error('Failed to load deals:', error);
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
