
import { Directive, Input, TemplateRef, ViewContainerRef, inject } from '@angular/core';
import { AuthService } from '../core/services/auth.service';
import { RoleService } from '../core/services/role.service';

@Directive({
  selector: '[appHasPermission]',
  standalone: true
})
export class HasPermissionDirective {
  private authService = inject(AuthService);
  private roleService = inject(RoleService);
  private templateRef = inject(TemplateRef<any>);
  private viewContainer = inject(ViewContainerRef);

  @Input()
  set appHasPermission(permission: string) {
    const userRole = this.authService.getUserRole();
    if (userRole && this.roleService.hasPermission(userRole, permission)) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    } else {
      this.viewContainer.clear();
    }
  }
}
