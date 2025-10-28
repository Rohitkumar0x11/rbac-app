import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { UserService } from '../../../core/services/user.service';
import { User } from '../../../core/models/user.model';
import { HasPermissionDirective } from '../../../shared/directives/has-permission.directive';
import { UserDialogComponent } from '../user-dialog/user-dialog';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, HasPermissionDirective, MatDialogModule],
  templateUrl: './user-list.html',
  styleUrls: ['./user-list.scss']
})
export class UserListComponent {
  userService = inject(UserService);
  dialog = inject(MatDialog);
  displayedColumns: string[] = ['id', 'username', 'role', 'actions'];
  users: User[] = [];

  constructor() {
    this.users = this.userService.getUsers();
  }

  openDialog(user?: User): void {
    const dialogRef = this.dialog.open(UserDialogComponent, {
      width: '400px',
      data: { user: user ? { ...user } : null }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (result.id) {
          this.userService.updateUser(result);
        } else {
          result.id = this.users.length + 1;
          this.userService.addUser(result);
        }
        this.users = this.userService.getUsers();
      }
    });
  }

  deleteUser(user: User): void {
    this.userService.deleteUser(user.id);
    this.users = this.userService.getUsers();
  }

  editUser(user: User): void {
    this.openDialog(user);
  }
}