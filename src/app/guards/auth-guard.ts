import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';

export const authGuard: CanActivateFn = (route, state) => {
 
  const servicioAuth = inject(AuthService);
  const routes = inject(Router);

  if(servicioAuth.sesionIniciada()){
  return true;
  }
  return routes.navigate(['/inicio']);
};
