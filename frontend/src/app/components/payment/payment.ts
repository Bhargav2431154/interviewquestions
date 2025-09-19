import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { OrderService } from '../../services/order-service';
import { cartService } from '../../services/cart-Service';
import { UserService } from '../../services/user-service';
import { PaymentService, PaymentRequest } from '../../services/payment.service';
import { ProductListItem } from '../../models/product.types';
import { Header } from '../header/header';
import { Footer } from '../footer/footer';
import { LoadingComponent } from '../loading/loading';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule, Header, Footer, LoadingComponent],
  templateUrl: './payment.html',
  styleUrls: ['./payment.css']
})
export class PaymentComponent implements OnInit {
  orderDetails: ProductListItem[] = [];
  totalAmount: number = 0;
  customerDetails: any = {};
  
  selectedPaymentMethod: string = 'card';
  
  // Card details
  cardNumber: string = '';
  expiryDate: string = '';
  cvv: string = '';
  cardHolderName: string = '';
  
  // UPI details
  upiId: string = '';
  
  // Net Banking
  selectedBank: string = '';
  

  
  // EMI
  selectedEmiTenure: string = '';
  
  isProcessing: boolean = false;
  paymentStep: number = 1;
  paymentStatus: 'pending' | 'processing' | 'success' | 'failed' = 'pending';
  transactionId: string = '';
  paymentFailureReason: string = '';

  constructor(
    private orderService: OrderService, 
    private cartService: cartService,
    private userService: UserService,
    private paymentService: PaymentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const orderData = this.orderService.getPaymentOrder();
    if (orderData) {
      this.orderDetails = orderData.items;
      this.totalAmount = orderData.totalAmount;
      this.customerDetails = orderData.customerDetails;
    } else {
      alert('No order found. Redirecting to cart.');
      this.router.navigate(['/home/cart']);
    }
  }

  selectPaymentMethod(method: string): void {
    this.selectedPaymentMethod = method;
  }

  processPayment(form: NgForm): void {
    if (form.invalid) {
      form.form.markAllAsTouched();
      return;
    }

    const currentUser = this.userService.getCurrentUser();
    if (!currentUser?.id) {
      alert('Please login to continue payment');
      return;
    }

    this.isProcessing = true;
    this.paymentStatus = 'processing';
    this.paymentStep = 2;
    
    // Create order first to get orderId
    this.orderService.createOrder(this.orderDetails, this.totalAmount, this.customerDetails).subscribe({
      next: (orderResponse) => {
        if (orderResponse.success && orderResponse.orderId) {
          // Process payment with backend
          const paymentRequest: PaymentRequest = {
            orderId: orderResponse.orderId,
            userId: currentUser.id!,
            amount: this.totalAmount,
            paymentMethod: this.selectedPaymentMethod,
            cardNumber: this.cardNumber,
            expiryDate: this.expiryDate,
            cvv: this.cvv,
            cardHolderName: this.cardHolderName,
            upiId: this.upiId
          };

          this.paymentService.processPayment(paymentRequest).subscribe({
            next: (paymentResponse) => {
              this.isProcessing = false;
              if (paymentResponse.success) {
                this.paymentStatus = 'success';
                this.paymentStep = 3;
                this.transactionId = paymentResponse.transactionId || this.generateTransactionId();
                
                // Clear cart and redirect
                this.cartService.clearCart(currentUser.id!).subscribe();
                this.orderService.clearPaymentOrder();
                
                setTimeout(() => {
                  this.router.navigate(['/order-history']);
                }, 2000);
              } else {
                this.paymentStatus = 'failed';
                this.paymentFailureReason = paymentResponse.message || 'Payment failed';
                this.paymentStep = 4;
              }
            },
            error: (error) => {
              this.isProcessing = false;
              this.paymentStatus = 'failed';
              this.paymentFailureReason = 'Payment processing failed. Please try again.';
              this.paymentStep = 4;
            }
          });
        } else {
          this.isProcessing = false;
          this.paymentStatus = 'failed';
          this.paymentFailureReason = 'Failed to create order';
          this.paymentStep = 4;
        }
      },
      error: (error) => {
        this.isProcessing = false;
        this.paymentStatus = 'failed';
        this.paymentFailureReason = 'Failed to create order. Please try again.';
        this.paymentStep = 4;
      }
    });
  }

  private generateTransactionId(): string {
    return 'TXN' + Date.now() + Math.random().toString(36).substr(2, 6).toUpperCase();
  }

  private getRandomFailureReason(): string {
    const reasons = [
      'Insufficient funds in account',
      'Card expired or invalid',
      'Transaction declined by bank',
      'Network timeout occurred',
      'Invalid CVV entered'
    ];
    return reasons[Math.floor(Math.random() * reasons.length)];
  }

  retryPayment(): void {
    this.paymentStatus = 'pending';
    this.paymentStep = 1;
    this.transactionId = '';
    this.paymentFailureReason = '';
  }

  goBack(): void {
    if (this.paymentStep === 1) {
      this.router.navigate(['/order-summary']);
    } else {
      this.retryPayment();
    }
  }
}