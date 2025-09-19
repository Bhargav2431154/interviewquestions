import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AdminService } from '../../services/admin.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule,RouterModule],
  templateUrl: './adminlogin.html',
  styleUrl: './adminlogin.css'
})
export class Adminlogin {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router, private adminService: AdminService) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

onSubmit() {
  console.log('Form submitted');
  console.log('Form valid:', this.loginForm.valid);
  console.log('Form values:', this.loginForm.value);
  
  if (this.loginForm.valid) {
    const { username, password } = this.loginForm.value;
    console.log('Username:', username, 'Password:', password);
    
    // Hardcoded admin credentials
    if (username === 'admin' && password === 'admin123') {
      console.log('Credentials match, logging in...');
      localStorage.setItem('currentAdmin', JSON.stringify({ username: 'admin', role: 'admin' }));
      console.log('Navigating to /admin...');
      this.router.navigate(['/admin'], { replaceUrl: true }).then(success => {
        console.log('Navigation result:', success);
      }).catch(error => {
        console.error('Navigation error:', error);
      });
    } else {
      console.log('Invalid credentials');
      alert('Invalid credentials! Use username: admin, password: admin123');
    }
  } else {
    console.log('Form is invalid');
    this.markFormGroupTouched();
  }
}


  private markFormGroupTouched() {
    Object.keys(this.loginForm.controls).forEach(key => {
      const control = this.loginForm.get(key);
      control?.markAsTouched();
    });
  }
}
