import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { ErrorHandlerService } from '../services/error-handler.service';
import { environment } from '../../environments/environment';

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {
  constructor(
    private router: Router,
    private errorHandler: ErrorHandlerService
  ) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        let errorMessage = 'An error occurred';
        
        if (error.error instanceof ErrorEvent) {
          // Client-side error
          errorMessage = `Network Error: ${error.error.message}`;
        } else {
          // Server-side error
          switch (error.status) {
            case 401:
              errorMessage = 'Session expired. Please login again.';
              this.router.navigate(['/login']);
              break;
            case 403:
              errorMessage = 'Access denied. Insufficient permissions.';
              break;
            case 404:
              errorMessage = 'Requested resource not found.';
              break;
            case 409:
              errorMessage = 'Conflict: Resource already exists.';
              break;
            case 422:
              errorMessage = 'Invalid data provided.';
              break;
            case 500:
              errorMessage = 'Server error. Please try again later.';
              break;
            case 503:
              errorMessage = 'Service temporarily unavailable.';
              break;
            default:
              errorMessage = `Request failed (${error.status}): ${error.message}`;
          }
        }
        
        // Show user-friendly error message
        this.errorHandler.showError(errorMessage);
        
        // Log detailed error in development
        if (environment.enableLogging) {
          console.error('HTTP Error Details:', {
            url: request.url,
            method: request.method,
            status: error.status,
            message: error.message,
            error: error.error
          });
        }
        
        return throwError(() => new Error(errorMessage));
      })
    );
  }
}