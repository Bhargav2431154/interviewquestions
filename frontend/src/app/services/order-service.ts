import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, throwError } from 'rxjs';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, retry, map } from 'rxjs/operators';
import { ProductListItem } from '../models/product.types';
import { SharedDataService } from './shared-data.service';
import { environment } from '../../environments/environment';

export interface PaymentDetails {
  method: string;
  transactionId: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  timestamp: Date;
}

export interface Order {
  id: string;
  items: ProductListItem[];
  totalAmount: number;
  customerInfo: {
    name: string;
    email: string;
    phone: string;
    contact: number;
    address: string;
  };
  orderDate: Date;
  status: 'pending' | 'processing' | 'completed' | 'cancelled';
  paymentDetails?: PaymentDetails;
}

export interface PreCheckoutOrder {
  items: ProductListItem[];
  totalAmount: number;
}

export interface PaymentOrder {
  items: ProductListItem[];
  totalAmount: number;
  customerDetails: any;
}

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiUrl = environment.apiUrl + '/orders';
  private ordersSubject = new BehaviorSubject<Order[]>([]);
  public orders$ = this.ordersSubject.asObservable();

  private currentOrderSubject = new BehaviorSubject<Order | null>(null);
  public currentOrder$ = this.currentOrderSubject.asObservable();

  private preCheckoutOrderSubject = new BehaviorSubject<PreCheckoutOrder | null>(null);
  public preCheckoutOrder$ = this.preCheckoutOrderSubject.asObservable();

  private paymentOrderSubject = new BehaviorSubject<PaymentOrder | null>(null);
  public paymentOrder$ = this.paymentOrderSubject.asObservable();

  constructor(private http: HttpClient, private sharedDataService: SharedDataService) {}

  loadUserOrders(userId: number): void {
    this.http.get<any[]>(`${this.apiUrl}/user/${userId}`)
      .pipe(
        retry(2),
        catchError(this.handleError.bind(this))
      )
      .subscribe({
        next: (orders) => {
          // Map backend orderItems to frontend items
          const mappedOrders = (orders || []).map(order => ({
            ...order,
            items: (order.orderItems || []).map((item: any) => ({
              id: item.productId,
              name: item.productName,
              price: item.price,
              quantity: item.quantity,
              imageUrl: item.imageUrl || 'assets/default.jpg',
              rating: item.rating || 0
            }))
          }));
          this.ordersSubject.next(mappedOrders);
        },
        error: (error) => console.error('Failed to load orders:', error)
      });
  }

  createOrder(items: ProductListItem[], totalAmount: number, customerInfo: any): Observable<any> {
    // Transform frontend data to match backend CheckoutDto structure
    const checkoutItems = items.map(item => ({
      productId: item.id,
      productName: item.name,
      price: item.price,
      quantity: item.quantity || 1
    }));

    const orderData = {
      userId: customerInfo.userId || customerInfo.id,
      items: checkoutItems
    };

    return new Observable(observer => {
      this.http.post(`${this.apiUrl}/create`, orderData)
        .pipe(
          retry(1),
          catchError(this.handleError.bind(this))
        )
        .subscribe({
          next: (response: any) => {
            // Backend returns OrderDto directly
            this.currentOrderSubject.next(response);
            if (orderData.userId) {
              this.loadUserOrders(orderData.userId);
            }
            observer.next({ success: true, order: response });
            observer.complete();
          },
          error: (error) => {
            observer.next({ success: false, message: 'Failed to create order' });
            observer.complete();
          }
        });
    });
  }

  getOrders(): Observable<Order[]> {
    return this.orders$;
  }

  getOrderById(id: string): Order | undefined {
    return this.ordersSubject.value.find(order => order.id === id);
  }

  updateOrderStatus(id: string, status: Order['status']): Observable<any> {
    return new Observable(observer => {
      this.http.put(`${this.apiUrl}/${id}/status`, { status })
        .pipe(
          retry(1),
          catchError(this.handleError.bind(this))
        )
        .subscribe({
          next: (response) => {
            const orders = this.ordersSubject.value.map(order =>
              order.id === id ? { ...order, status } : order
            );
            this.ordersSubject.next(orders);
            observer.next({ success: true, message: 'Order status updated' });
            observer.complete();
          },
          error: (error) => {
            observer.next({ success: false, message: 'Failed to update order status' });
            observer.complete();
          }
        });
    });
  }

  private generateOrderId(): string {
    return 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
  }

  clearCurrentOrder(): void {
    this.currentOrderSubject.next(null);
  }

  setPreCheckoutOrder(order: PreCheckoutOrder): void {
    this.preCheckoutOrderSubject.next(order);
  }


  getAndClearPreCheckoutOrder(): PreCheckoutOrder | null {
    const order = this.preCheckoutOrderSubject.value;
    this.preCheckoutOrderSubject.next(null);
    return order;
  }

  setPaymentOrder(order: PaymentOrder): void {
    this.paymentOrderSubject.next(order);
  }

  getPaymentOrder(): PaymentOrder | null {
    return this.paymentOrderSubject.value;
  }

  clearPaymentOrder(): void {
    this.paymentOrderSubject.next(null);
  }

  createOrderWithPayment(items: ProductListItem[], totalAmount: number, customerInfo: any, paymentDetails: PaymentDetails): Observable<any> {
    // Transform frontend data to match backend CheckoutDto structure
    const checkoutItems = items.map(item => ({
      productId: item.id,
      productName: item.name,
      price: item.price,
      quantity: item.quantity || 1
    }));

    const orderData = {
      userId: customerInfo.userId || customerInfo.id,
      items: checkoutItems
    };

    return new Observable(observer => {
      this.http.post(`${this.apiUrl}/create-with-payment`, orderData)
        .pipe(
          retry(1),
          catchError(this.handleError.bind(this))
        )
        .subscribe({
          next: (response: any) => {
            // Backend returns OrderDto directly
            this.currentOrderSubject.next(response);
            if (orderData.userId) {
              this.loadUserOrders(orderData.userId);
            }
            observer.next({ success: true, order: response });
            observer.complete();
          },
          error: (error) => {
            observer.next({ success: false, message: 'Failed to create order with payment' });
            observer.complete();
          }
        });
    });
  }

  getOrderDetails(orderId: string): Observable<any> {
    return new Observable(observer => {
      this.http.get<any>(`${this.apiUrl}/${orderId}`)
        .pipe(
          retry(2),
          catchError(this.handleError.bind(this))
        )
        .subscribe({
          next: (order) => {
            if (order) {
              // Map backend orderItems to frontend items
              const mappedOrder = {
                ...order,
                items: (order.orderItems || []).map((item: any) => ({
                  id: item.productId,
                  name: item.productName,
                  price: item.price,
                  quantity: item.quantity,
                  imageUrl: item.imageUrl || 'assets/default.jpg',
                  rating: item.rating || 0
                }))
              };
              observer.next({ success: true, order: mappedOrder });
            } else {
              observer.next({ success: false, message: 'Order not found' });
            }
            observer.complete();
          },
          error: (error) => {
            observer.next({ success: false, message: 'Failed to fetch order details' });
            observer.complete();
          }
        });
    });
  }

  cancelOrder(orderId: string): Observable<any> {
    return new Observable(observer => {
      this.http.put(`${this.apiUrl}/${orderId}/cancel`, {})
        .pipe(
          retry(1),
          catchError(this.handleError.bind(this))
        )
        .subscribe({
          next: (response) => {
            const orders = this.ordersSubject.value.map(order =>
              order.id === orderId ? { ...order, status: 'cancelled' as const } : order
            );
            this.ordersSubject.next(orders);
            observer.next({ success: true, message: 'Order cancelled successfully' });
            observer.complete();
          },
          error: (error) => {
            observer.next({ success: false, message: 'Failed to cancel order' });
            observer.complete();
          }
        });
    });
  }

  /**
   * Fetch a single order by orderId from the backend
   */
  fetchOrderById(orderId: string): Observable<Order> {
    return this.http.get<any>(`${this.apiUrl}/${orderId}`)
      .pipe(
        retry(2),
        catchError(this.handleError.bind(this)),
        // Map backend orderDto to frontend Order
        map(order => ({
          ...order,
          items: (order.orderItems || []).map((item: any) => ({
            id: item.productId,
            name: item.productName,
            price: item.price,
            quantity: item.quantity,
            imageUrl: item.imageUrl || 'assets/default.jpg',
            rating: item.rating || 0
          })),
          customerInfo: {
            name: order.userName || 'N/A',
            email: order.userEmail || '',
            phone: order.userPhone || '',
            contact: order.userId || '',
            address: order.userAddress || ''
          },
          orderDate: order.createdAt || order.orderDate || new Date(),
        }))
      );
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred';
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Error: ${error.error.message}`;
    } else {
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    console.error('Order Service Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }
}
