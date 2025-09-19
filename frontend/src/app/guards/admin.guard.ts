import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AdminService } from '../services/admin.service';

@Injectable({ providedIn: 'root' })
export class AdminGuard implements CanActivate {
  constructor(private router: Router, private adminService: AdminService) {}

  canActivate(): boolean {
    // Backend should handle admin session validation via cookies
    // For now, allow access and let backend endpoints handle authorization
    return true;
  }
}
