import { Component } from '@angular/core';
import { Header } from '../header/header';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login-page',
  imports: [Header, RouterModule, FormsModule],
  templateUrl: './login-page.html',
  styleUrl: './login-page.css'
})
export class LoginPage {
  username = '';
  password = '';

  constructor(private router: Router) {}

  login() {
    // For demo: set a dummy userId in localStorage if username and password are entered
    if (this.username && this.password) {
      localStorage.setItem('userId', '1'); // You can use a real user ID from backend if available
      alert('Login successful!');
      this.router.navigate(['/']); // Redirect to home or products page
    } else {
      alert('Please enter username and password.');
    }
  }
}
