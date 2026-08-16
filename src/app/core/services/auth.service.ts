import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly tokenKey = 'wolf_auth_token';
  private readonly userKey = 'wolf_auth_user';
  
  private readonly currentUserState = signal<User | null>(null);
  readonly currentUser = this.currentUserState.asReadonly();
  readonly isAuthenticated = signal<boolean>(false);

  constructor(private router: Router) {
    this.checkAuth();
  }

  private checkAuth() {
    const token = localStorage.getItem(this.tokenKey);
    const userStr = localStorage.getItem(this.userKey);
    if (token && userStr) {
      try {
        this.currentUserState.set(JSON.parse(userStr));
        this.isAuthenticated.set(true);
      } catch (e) {
        this.logout();
      }
    }
  }

  login(email: string, password: string): boolean {
    // Simulated credentials
    if (email === 'admin@wolfdev.studio' && password === 'admin123') {
      const user: User = {
        id: 1,
        email: 'admin@wolfdev.studio',
        name: 'Administrador Wolf',
        role: 'admin'
      };
      localStorage.setItem(this.tokenKey, 'simulated-jwt-token-123456');
      localStorage.setItem(this.userKey, JSON.stringify(user));
      this.currentUserState.set(user);
      this.isAuthenticated.set(true);
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
    localStorage.removeItem(this.userKey);
    this.currentUserState.set(null);
    this.isAuthenticated.set(false);
    this.router.navigate(['/admin/login']);
  }
}
