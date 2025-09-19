import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { OrderService, Order } from '../../services/order-service';
import { UserService } from '../../services/user-service';
import { LoadingComponent } from '../loading/loading';

@Component({
  selector: 'app-track-order',
  standalone: true,
  imports: [CommonModule, LoadingComponent],
  templateUrl: './track-order.html',
  styleUrls: ['./track-order.css']
})
export class TrackOrderComponent implements OnInit {
  orderId: string | null = null;
  order: Order | null = null;
  trackingStatus: string = 'pending';
  loading = true;
  error: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private orderService: OrderService,
    private userService: UserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const currentUser = this.userService.getCurrentUser();
    if (!currentUser) {
      alert('Please login to track your order.');
      this.router.navigate(['/login']);
      return;
    }

    this.orderId = this.route.snapshot.paramMap.get('id');
    if (this.orderId) {
      this.loadOrderDetails();
    } else {
      this.error = 'Invalid order ID';
      this.loading = false;
    }
  }

  loadOrderDetails() {
    if (!this.orderId) return;
    
    this.loading = true;
    this.error = null;
    
    this.orderService.getOrderDetails(this.orderId).subscribe({
      next: (response) => {
        if (response.success) {
          this.order = response.order;
          if (this.order) {
            this.trackingStatus = this.order.status;
          }
        } else {
          this.error = response.message || 'Order not found';
        }
        this.loading = false;
      },
      error: (error) => {
        console.error('Failed to load order details:', error);
        this.error = 'Failed to load order details. Please try again.';
        this.loading = false;
      }
    });
  }

  retryLoad(): void {
    this.loadOrderDetails();
  }

  goBack(): void {
    this.router.navigate(['/order-history']);
  }

  isStepCompleted(step: string): boolean {
    const steps = ['pending', 'processing', 'completed'];
    const currentIndex = steps.indexOf(this.trackingStatus);
    const stepIndex = steps.indexOf(step);
    return stepIndex <= currentIndex && this.trackingStatus !== 'cancelled';
  }

  getStatusMessage(): string {
    switch (this.trackingStatus) {
      case 'pending': return 'Order placed and waiting for confirmation';
      case 'processing': return 'Order confirmed and being prepared';
      case 'completed': return 'Order delivered successfully';
      case 'cancelled': return 'Order has been cancelled';
      default: return 'Order status unknown';
    }
  }
}
