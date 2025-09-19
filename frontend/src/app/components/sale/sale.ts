import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Header } from "../header/header";
import { Rating } from "../rating/rating";
import { Footer } from "../footer/footer";
import { ProductListItem } from '../../models/product.types';
import { cartService } from '../../services/cart-Service';
import { UserService } from '../../services/user-service';
import { Productservice } from '../../services/productservice';
import { Router } from '@angular/router';
import { ViewportScroller } from '@angular/common';
@Component({
  selector: 'app-sale',
  standalone: true,
  imports: [CommonModule, Header, Rating, Footer],
  templateUrl: './sale.html',
  styleUrl: './sale.css'
})
export class Sale implements OnInit {
     products: ProductListItem[] = [];
     loading = true;
     constructor(
       private cartService: cartService, 
       private userService: UserService, 
       private productService: Productservice,
       private router: Router,
       private scroller: ViewportScroller
     ) {}

     ngOnInit(): void {
       this.loadSaleProducts();
     }

     loadSaleProducts(): void {
       this.loading = true;
       this.productService.getProductsByCollection('Sale').subscribe({
         next: (products) => {
           this.products = products;
           this.loading = false;
         },
         error: (error) => {
           console.error('Failed to load sale products:', error);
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
         this.scroller.scrollToPosition([0, 0]);
     }
}