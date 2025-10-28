import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { RoleService, Role } from '../../../core/services/role.service';
import { RoleDialogComponent } from '../role-dialog/role-dialog';

@Component({
  selector: 'app-role-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatDialogModule],
  templateUrl: './role-list.html',
  styleUrls: ['./role-list.scss']
})
export class RoleListComponent {
  roleService = inject(RoleService);
  dialog = inject(MatDialog);
  displayedColumns: string[] = ['id', 'name', 'permissions', 'actions'];
  roles: Role[] = [];

  constructor() {
    this.roles = this.roleService.getRoles();
  }

  openDialog(role?: Role): void {
    const dialogRef = this.dialog.open(RoleDialogComponent, {
      width: '400px',
      data: { role: role ? { ...role } : null }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        if (result.id) {
          this.roleService.updateRole(result);
        } else {
          result.id = this.roles.length + 1;
          this.roleService.addRole(result);
        }
        this.roles = this.roleService.getRoles();
      }
    });
  }

  deleteRole(role: Role): void {
    this.roleService.deleteRole(role.id);
    this.roles = this.roleService.getRoles();
  }
}