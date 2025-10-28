import { Injectable, signal } from '@angular/core';
import { User } from '../../core/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private readonly users = signal<User[]>([]);

  constructor() {
    // Initialize with some mock data
    const initialUsers: User[] = [
      { id: 1, username: 'admin', role: 'Admin' },
      { id: 2, username: 'user1', role: 'User' },
      { id: 3, username: 'user2', role: 'User' }
    ];
    this.users.set(initialUsers);
  }

  getUsers(): User[] {
    return this.users();
  }

  addUser(user: User): void {
    this.users.set([...this.users(), user]);
  }

  updateUser(updatedUser: User): void {
    const users = this.users().map(user =>
      user.id === updatedUser.id ? updatedUser : user
    );
    this.users.set(users);
  }

  deleteUser(userId: number): void {
    const users = this.users().filter(user => user.id !== userId);
    this.users.set(users);
  }
}
