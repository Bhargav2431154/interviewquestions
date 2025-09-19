import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiConfigService {
  private readonly baseUrl = environment.apiUrl;

  // User Service Endpoints
  readonly userEndpoints = {
    register: `${this.baseUrl}/users/register`,
    login: `${this.baseUrl}/users/login`,
    profile: `${this.baseUrl}/users/profile`,
    updateProfile: `${this.baseUrl}/users/profile`
  };

  // Product Service Endpoints
  readonly productEndpoints = {
    getAll: `${this.baseUrl}/products`,
    getById: (id: number) => `${this.baseUrl}/products/${id}`,
    getByCategory: (category: string) => `${this.baseUrl}/products/category/${category}`,
    search: `${this.baseUrl}/products/search`
  };

  // Cart Service Endpoints
  readonly cartEndpoints = {
    getUserCart: (userId: number) => `${this.baseUrl}/cart/${userId}`,
    addToCart: `${this.baseUrl}/cart/add`,
    updateCart: `${this.baseUrl}/cart/update`,
    removeFromCart: (itemId: number) => `${this.baseUrl}/cart/remove/${itemId}`,
    clearCart: (userId: number) => `${this.baseUrl}/cart/clear/${userId}`
  };

  // Order Service Endpoints
  readonly orderEndpoints = {
    create: `${this.baseUrl}/orders/create`,
    getUserOrders: (userId: number) => `${this.baseUrl}/orders/user/${userId}`,
    getOrderById: (orderId: number) => `${this.baseUrl}/orders/${orderId}`,
    updateStatus: (orderId: number) => `${this.baseUrl}/orders/${orderId}/status`
  };

  // Payment Service Endpoints
  readonly paymentEndpoints = {
    process: `${this.baseUrl}/payments/process`,
    getStatus: (orderId: number) => `${this.baseUrl}/payments/status/${orderId}`,
    refund: `${this.baseUrl}/payments/refund`
  };

  // Admin Service Endpoints
  readonly adminEndpoints = {
    login: `${this.baseUrl}/admin/login`,
    getAllOrders: `${this.baseUrl}/admin/orders`,
    updateOrderStatus: (orderId: number) => `${this.baseUrl}/admin/orders/${orderId}/status`,
    updateProductCategory: (productId: number) => `${this.baseUrl}/admin/products/${productId}/category`,
    getUsers: `${this.baseUrl}/admin/users`,
    getStats: `${this.baseUrl}/admin/stats`
  };

  getTimeout(): number {
    return environment.apiTimeout;
  }

  getRetryAttempts(): number {
    return environment.retryAttempts;
  }
}