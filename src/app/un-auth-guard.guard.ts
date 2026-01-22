import { CanActivateFn } from '@angular/router';

export const unAuthGuardGuard: CanActivateFn = (route, state) => {
  const user = localStorage.getItem('currentUser');

  if(user) return false;
  
  return true;
};
