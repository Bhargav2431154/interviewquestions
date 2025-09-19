import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { cartService } from '../../services/cart-Service';
import { OrderService } from '../../services/order-service';
import { UserService } from '../../services/user-service';
import { Header } from "../header/header";
import { Footer } from "../footer/footer";
import { LoadingComponent } from '../loading/loading';
import { ProductListItem } from '../../models/product.types';
import { User } from '../../models/user.model';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule, Header, Footer, RouterLink, LoadingComponent],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css']
})
export class CartComponent implements OnInit, OnDestroy {
  cartItems: ProductListItem[] = [];
  savedItems: any[] = [];
  couponCode: string = '';
  appliedDiscount: number = 0;
  totalAmount: number = 0;
  customerName: string = '';
  customerEmail: string = '';
  customerPhone: string = '';
  showCheckoutForm: boolean = false;

  cartSubscription!: Subscription;
  currentUser: User | null = null;
  loading = false;

  constructor(
    private cartService: cartService,
    private orderService: OrderService,
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.currentUser = this.userService.getCurrentUser();
    if (!this.currentUser) {
      this.router.navigate(['/login']);
      return;
    }

    // Load user's cart from backend
    this.cartService.loadUserCart(this.currentUser.id!);
    
    this.cartSubscription = this.cartService.cartItems$.subscribe(items => {
      this.cartItems = items;
      this.calculateTotal();
    });
  }

  ngOnDestroy(): void {
    if (this.cartSubscription) {
      this.cartSubscription.unsubscribe();
    }
  }

  changeQuantity(index: number, delta: number): void {
    if (!this.currentUser) return;
    
    const item = this.cartItems[index];
    const newQty = (item.quantity ?? 0) + delta;

    if (newQty >= 1 && newQty <= 5) {
      this.loading = true;
      this.cartService.updateQuantity(item.id, newQty, this.currentUser.id!).subscribe({
        next: (response) => {
          if (response.success) {
            console.log('Quantity updated successfully');
          } else {
            alert(response.message || 'Failed to update quantity');
          }
          this.loading = false;
        },
        error: (error) => {
          console.error('Update quantity error:', error);
          alert('Failed to update quantity');
          this.loading = false;
        }
      });
    } else if (newQty > 5) {
      alert('Maximum quantity allowed is 5.');
    } else if (newQty < 1) {
      this.confirmRemove(index);
    }
  }
  calculateTotal(): void {
    this.totalAmount = this.cartItems.reduce(
      (sum, item) => sum + (item.price * (item.quantity || 1)),
      0
    );

    if (this.appliedDiscount > 0) {
      this.totalAmount -= this.appliedDiscount;
    }
  }
  applyCoupon(): void {
    const code = this.couponCode.trim().toUpperCase();

    if (code === 'SAVE50') {
      this.appliedDiscount = 50;
      alert('Coupon applied: ₹50 off!');
    } else if (code === 'DISCOUNT10') {
      const subtotal = this.cartItems.reduce(
        (sum, item) => sum + (item.price * (item.quantity || 1)),
        0
      );
      this.appliedDiscount = subtotal * 0.1;
      alert('Coupon applied: 10% off!');
    } else {
      alert('Invalid coupon code.');
      this.appliedDiscount = 0;
    }

    this.calculateTotal();
  }

  confirmRemove(index: number): void {
    if (window.confirm('Are you sure you want to remove this item?')) {
      this.removeItem(index);
    }
  }
  
  removeItem(index: number): void {
    if (!this.currentUser) return;
    
    const item = this.cartItems[index];
    this.loading = true;
    
    this.cartService.removeItem(item.id, this.currentUser.id!).subscribe({
      next: (response) => {
        if (response.success) {
          console.log('Item removed successfully');
        } else {
          alert(response.message || 'Failed to remove item');
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Remove item error:', error);
        alert('Failed to remove item');
        this.loading = false;
      }
    });
  }

  saveForLater(index: number): void {
    const item = this.cartItems[index];
    this.savedItems.push(item);
    this.cartService.removeItem(item.id, this.currentUser!.id!).subscribe({
      next: (response) => {
        if (response.success) {
          alert(`${item.name} has been saved for later.`);
        } else {
          alert(response.message || 'Failed to save item for later');
        }
      },
      error: (error) => {
        console.error('Save for later error:', error);
        alert('Failed to save item for later');
      }
    });
  }

  toggleCheckoutForm(): void {
    this.showCheckoutForm = !this.showCheckoutForm;
  }

  checkout(): void {
    if (this.cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
  }
  payNow(): void {
    if (this.cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    this.toggleCheckoutForm();
  }

  proceedToCheckout(): void {
    if (this.cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    if (!this.currentUser) {
      alert('Please login to proceed with checkout');
      this.router.navigate(['/login']);
      return;
    }

    const orderDetails = {
      items: this.cartItems,
      totalAmount: this.totalAmount
    };
    this.orderService.setPreCheckoutOrder(orderDetails);
    this.router.navigate(['/order-summary']);
  }
}
