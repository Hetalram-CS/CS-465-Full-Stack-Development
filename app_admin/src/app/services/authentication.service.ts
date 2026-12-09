import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { tap } from 'rxjs';
import { AuthResponse } from '../models/auth-response';
import { User } from '../models/user';
import { BROWSER_STORAGE } from '../storage';

@Injectable({ providedIn: 'root' })
export class AuthenticationService {
  private readonly http = inject(HttpClient);
  private readonly storage = inject(BROWSER_STORAGE);
  private readonly tokenKey = 'travlr-admin-token';

  login(email: string, password: string) {
    return this.http
      .post<AuthResponse>('http://localhost:3000/api/login', { email, password })
      .pipe(tap(({ token }) => this.storage.setItem(this.tokenKey, token)));
  }

  logout(): void {
    this.storage.removeItem(this.tokenKey);
  }

  getToken(): string | null {
    return this.storage.getItem(this.tokenKey);
  }

  isLoggedIn(): boolean {
    return this.getCurrentUser() !== null;
  }

  getCurrentUser(): User | null {
    const payload = this.getToken()?.split('.')[1];

    if (!payload) {
      return null;
    }

    try {
      const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
      const bytes = Uint8Array.from(atob(base64), char => char.charCodeAt(0));
      const { email, name, exp } = JSON.parse(new TextDecoder().decode(bytes));

      if (
        typeof email !== 'string' ||
        typeof name !== 'string' ||
        typeof exp !== 'number' ||
        exp <= Date.now() / 1000
      ) {
        return null;
      }

      return { email, name };
    } catch {
      return null;
    }
  }
}