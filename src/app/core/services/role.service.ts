import { Injectable, signal } from '@angular/core';

export interface Role {
  id: number;
  name: string;
  permissions: {
    pages: string[];
    features: string[];
  };
}

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  private readonly roles = signal<Role[]>([]);

  constructor() {
    const initialRoles: Role[] = [
      {
        id: 1,
        name: 'Admin',
        permissions: {
          pages: ['Dashboard', 'Users', 'Roles'],
          features: ['Add User', 'Edit User', 'Delete User']
        }
      },
      {
        id: 2,
        name: 'User',
        permissions: {
          pages: ['Dashboard', 'Users'],
          features: []
        }
      }
    ];
    this.roles.set(initialRoles);
  }

  getRoles(): Role[] {
    return this.roles();
  }

  addRole(role: Role): void {
    this.roles.set([...this.roles(), role]);
  }

  updateRole(updatedRole: Role): void {
    const roles = this.roles().map(role =>
      role.id === updatedRole.id ? updatedRole : role
    );
    this.roles.set(roles);
  }

  deleteRole(roleId: number): void {
    const roles = this.roles().filter(role => role.id !== roleId);
    this.roles.set(roles);
  }

  hasPermission(roleName: string, permission: string): boolean {
    const role = this.roles().find(r => r.name === roleName);
    if (!role) {
      return false;
    }
    return role.permissions.features.includes(permission);
  }
}
