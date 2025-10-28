import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isLoggedIn()) {
    const userRole = authService.getUserRole();
    const requiredRoles = route.data['roles'] as string[];

    if (requiredRoles && requiredRoles.length > 0 && !requiredRoles.includes(userRole!)) {
      router.navigate(['/dashboard']); // Redirect to a default page if role doesn't match
      return false;
    }

    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};
