import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly currentUser = signal<User | null>(null);

  constructor(private router: Router) {
    const user = localStorage.getItem('currentUser');
    if (user) {
      this.currentUser.set(JSON.parse(user));
    }
  }

  login(username: string): void {
    // For dummy login, we'll just create a user object with the provided username and a role.
    // In a real app, you would validate the credentials against a backend.
    const role = username.toLowerCase() === 'admin' ? 'Admin' : 'User';
    const user: User = { id: 1, username, role };
    localStorage.setItem('currentUser', JSON.stringify(user));
    this.currentUser.set(user);
    this.router.navigate(['/dashboard']);
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    this.currentUser.set(null);
    this.router.navigate(['/login']);
  }

  getCurrentUser(): User | null {
    return this.currentUser();
  }

  getUserRole(): string | null {
    const user = this.getCurrentUser();
    return user ? user.role : null;
  }

  isLoggedIn(): boolean {
    return !!this.currentUser();
  }
}
