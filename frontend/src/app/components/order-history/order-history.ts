import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { OrderService, Order } from '../../services/order-service';
import { UserService } from '../../services/user-service';
import { User } from '../../models/user.model';
import { Header } from "../header/header";
import { Footer } from "../footer/footer";
import { LoadingComponent } from '../loading/loading';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [CommonModule, DatePipe, Header, Footer, LoadingComponent],
  templateUrl: './order-history.html',
  styleUrls: ['./order-history.css']
})
export class OrderHistoryComponent implements OnInit, OnDestroy {

  orders: Order[] = [];
  currentUser: User | null = null;
  loading = true;
  error: string | null = null;
  private ordersSubscription!: Subscription;

  constructor(
    private orderService: OrderService, 
    private userService: UserService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.currentUser = this.userService.getCurrentUser();
    if (!this.currentUser) {
      alert('Please login to view your order history.');
      this.router.navigate(['/login']);
      return;
    }

    this.loadUserOrders();
  }

  loadUserOrders(): void {
    if (!this.currentUser?.id) return;
    
    this.loading = true;
    this.error = null;
    
    // Load user orders from backend
    this.orderService.loadUserOrders(this.currentUser.id);
    
    // Subscribe to the orders$ observable to get all orders in real-time
    this.ordersSubscription = this.orderService.getOrders().subscribe({
      next: (allOrders) => {
        this.orders = allOrders;
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load orders:', error);
        this.error = 'Failed to load order history. Please try again.';
        this.loading = false;
      }
    });
  }

  ngOnDestroy(): void {
    if (this.ordersSubscription) {
      this.ordersSubscription.unsubscribe();
    }
  }

  // Method to view the order details page
  viewOrderDetails(orderId: string): void {
    this.router.navigate(['/order-details', orderId]);
  }

  // Method to cancel an order
  cancelOrder(orderId: string): void {
    if (confirm('Are you sure you want to cancel this order?')) {
      this.orderService.cancelOrder(orderId).subscribe({
        next: (response) => {
          if (response.success) {
            alert('Order cancelled successfully');
            this.loadUserOrders(); // Refresh the orders
          } else {
            alert(response.message || 'Failed to cancel order');
          }
        },
        error: (error) => {
          console.error('Cancel order error:', error);
          alert('Failed to cancel order');
        }
      });
    }
  }

  // Method to retry loading orders
  retryLoad(): void {
    this.loadUserOrders();
  }

  // Method to view the track order page
  trackOrder(orderId: string): void {
    this.router.navigate(['/track-order', orderId]);
  }

  // Method to view payment details
  viewPaymentDetails(order: Order): void {
    if (order.paymentDetails) {
      const details = `Payment Details:\n\nTransaction ID: ${order.paymentDetails.transactionId}\nMethod: ${order.paymentDetails.method}\nStatus: ${order.paymentDetails.status}\nTimestamp: ${new Date(order.paymentDetails.timestamp).toLocaleString()}`;
      alert(details);
    }
  }
}