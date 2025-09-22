import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-admin-sales',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-sales.html',
  styleUrl: './admin-sales.css'
})
export class AdminSales implements OnInit {
  orders: any[] = [];

  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.adminService.getAllOrders().subscribe({
      next: (orders) => {
        this.orders = orders || [];
      },
      error: (error) => {
        console.error('Failed to load orders:', error);
        this.orders = [];
      }
    });
  }

  formatDate(date: string | Date): string {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString();
  }

  getStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'processing': return 'bg-yellow-100 text-yellow-800';
      case 'pending': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  getTotalSales(): number {
    return this.orders.reduce((total, order) => total + order.totalAmount, 0);
  }

  getCompletedOrders(): number {
    return this.orders.filter(order => order.status === 'completed').length;
  }

  getAverageOrderValue(): number {
    if (this.orders.length === 0) return 0;
    const total = this.getTotalSales();
    return total / this.orders.length;
  }

  getTodaysOrders(): number {
    const today = new Date().toDateString();
    return this.orders.filter(order =>
      new Date(order.createdAt).toDateString() === today
    ).length;
  }

  acceptOrder(order: any) {
    if (confirm(`Accept order ${order.orderId}?`)) {
      this.adminService.updateOrderStatus(order.orderId, 'processing').subscribe({
        next: () => this.ngOnInit(),
        error: (error) => console.error('Failed to update order status:', error)
      });
    }
  }

  rejectOrder(order: any) {
    if (confirm(`Reject order ${order.orderId}?`)) {
      this.adminService.updateOrderStatus(order.orderId, 'cancelled').subscribe({
        next: () => this.ngOnInit(),
        error: (error) => console.error('Failed to update order status:', error)
      });
    }
  }

  completeOrder(order: any) {
    if (confirm(`Mark order ${order.orderId} as completed?`)) {
      this.adminService.updateOrderStatus(order.orderId, 'completed').subscribe({
        next: () => this.ngOnInit(),
        error: (error) => console.error('Failed to update order status:', error)
      });
    }
  }

  getPendingOrdersCount(): number {
    return this.orders.filter(order => order.status === 'pending').length;
  }

  getPaymentStatusClass(status: string): string {
    switch (status.toLowerCase()) {
      case 'completed': return 'status-completed';
      case 'processing': return 'status-processing';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'failed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  }

  acceptOrderNew(order: any) {
    if (confirm(`Accept order ${order.orderId}?`)) {
      this.adminService.acceptOrder(order.orderId).subscribe({
        next: () => this.ngOnInit(),
        error: (error) => console.error('Failed to accept order:', error)
      });
    }
  }

  removeOrderNew(order: any) {
    if (confirm(`Remove order ${order.orderId}? This action cannot be undone.`)) {
      this.adminService.removeOrder(order.orderId).subscribe({
        next: () => this.ngOnInit(),
        error: (error) => console.error('Failed to remove order:', error)
      });
    }
  }
  
  deleteOrderSimple(order: any) {
    if (confirm(`Delete order ${order.orderId}? This action cannot be undone.`)) {
      console.log('Attempting to delete order:', order.orderId);
      console.log('Delete URL will be:', `http://localhost:9091/api/admin/orders/${order.orderId}`);
      this.adminService.deleteOrder(order.orderId).subscribe({
        next: (response) => {
          console.log('Delete successful:', response);
          this.ngOnInit();
        },
        error: (error) => {
          console.error('Failed to delete order:', error);
          console.error('Error details:', error.error);
        }
      });
    }
  }
  
  deleteOrderDirect(order: any) {
    if (confirm(`Delete order ${order.orderId} directly? This action cannot be undone.`)) {
      console.log('Attempting direct delete:', order.orderId);
      this.adminService.deleteOrderDirect(order.orderId).subscribe({
        next: (response) => {
          console.log('Direct delete successful:', response);
          this.ngOnInit();
        },
        error: (error) => {
          console.error('Direct delete failed:', error);
        }
      });
    }
  }
  
  cancelOrder(order: any) {
    if (confirm(`Cancel order ${order.orderId}?`)) {
      this.adminService.updateOrderStatus(order.orderId, 'CANCELLED').subscribe({
        next: () => this.ngOnInit(),
        error: (error) => console.error('Failed to cancel order:', error)
      });
    }
  }

  markAsDelivered(order: any) {
    if (confirm(`Mark order ${order.orderId} as delivered?`)) {
      this.adminService.updateOrderStatus(order.orderId, 'DELIVERED').subscribe({
        next: () => {
          alert('Order marked as delivered successfully!');
          this.ngOnInit();
        },
        error: (error) => {
          console.error('Failed to mark order as delivered:', error);
          alert('Failed to update order status');
        }
      });
    }
  }
  
  markAsDeliveredNew(order: any) {
    if (confirm(`Mark order ${order.orderId} as delivered?`)) {
      console.log('Attempting to mark order as delivered:', order.orderId);
      this.adminService.markOrderAsDelivered(order.orderId).subscribe({
        next: (response) => {
          console.log('Order marked as delivered successfully:', response);
          alert('Order marked as delivered successfully!');
          this.ngOnInit();
        },
        error: (error) => {
          console.error('Failed to mark order as delivered:', error);
          console.error('Error details:', error.error);
          alert(`Failed to mark order as delivered: ${error.error?.message || error.message || 'Unknown error'}`);
        }
      });
    }
  }
}
