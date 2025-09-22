import { inject } from '@angular/core';
import { CanActivateChildFn, CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
 const authService=inject(AuthService);
 const router=inject(Router);
debugger
let status=authService.isLoggedInUser();
 if(status){
  return true;
 }
 else{
  router.navigate(['/']);
  return false;
 }
};

export const authChildGuard: CanActivateChildFn = (route, state) => {
  return authGuard(route, state);
};