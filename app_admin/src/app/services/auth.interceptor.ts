import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthenticationService } from './authentication.service';

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const isTripWrite = ['POST', 'PUT', 'DELETE'].includes(request.method)
    && /^http:\/\/localhost:3000\/api\/trips(?:\/[^/?#]+)?$/.test(request.url);

  if (!isTripWrite) {
    return next(request);
  }

  const auth = inject(AuthenticationService);
  const token = auth.isLoggedIn() ? auth.getToken() : null;
  return next(token
    ? request.clone({ setHeaders: { Authorization: 'Bearer ' + token } })
    : request);
};
