import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, timer } from 'rxjs';
import { retryWhen, mergeMap, finalize } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable()
export class RetryInterceptor implements HttpInterceptor {
  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      retryWhen(errors =>
        errors.pipe(
          mergeMap((error: HttpErrorResponse, index: number) => {
            // Don't retry on client errors (4xx) except 408 (timeout)
            if (error.status >= 400 && error.status < 500 && error.status !== 408) {
              return throwError(() => error);
            }
            
            // Don't retry beyond the configured limit
            if (index >= environment.retryAttempts) {
              return throwError(() => error);
            }
            
            // Exponential backoff: 1s, 2s, 4s...
            const delay = Math.pow(2, index) * 1000;
            
            if (environment.enableLogging) {
              console.log(`Retrying request (attempt ${index + 1}/${environment.retryAttempts}) after ${delay}ms delay`);
            }
            
            return timer(delay);
          })
        )
      )
    );
  }
}