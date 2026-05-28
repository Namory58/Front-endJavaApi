import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const user = authService.getUser();
  if (user && user.roles.includes('ADMIN')) {
    return true;
  }

  // Sinon, redirection vers le login ou accueil
  router.navigate(['/login']);
  return false;
};