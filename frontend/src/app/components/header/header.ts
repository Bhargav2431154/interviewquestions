import { CommonModule } from '@angular/common';
import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { UserService } from '../../services/user-service';
import { User } from '../../models/user.model';
import { FormsModule } from '@angular/forms';
import { cartService } from '../../services/cart-Service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class Header implements OnInit, OnDestroy {
  open = false;
  currentUser: User | null = null;
  cartCount = 0;
  showUserDropdown = false;
  private userSub!: Subscription;
  private cartSub!: Subscription;

  constructor(public router: Router, private userService: UserService, private cartService: cartService) {}

  ngOnInit(): void {
    this.userSub = this.userService.currentUser$.subscribe(user => {
      this.currentUser = user;
      // Load user's cart when user logs in
      if (user && user.id) {
        this.cartService.loadUserCart(user.id);
      }
    });

    // Use the enhanced cart count observable
    this.cartSub = this.cartService.cartCount$.subscribe(count => {
      this.cartCount = count;
    });
  }

  ngOnDestroy(): void {
    this.userSub.unsubscribe();
    if (this.cartSub) {
      this.cartSub.unsubscribe();
    }
  }

  toggleUserDropdown() {
    this.showUserDropdown = !this.showUserDropdown;
  }

  hideUserDropdown() {
    this.showUserDropdown = false;
  }

  logout(): void {
    this.userService.logout();
    // Clear cart count on logout
    this.cartCount = 0;
    this.router.navigate(['/landing-page']);
    this.hideUserDropdown();
  }
}
