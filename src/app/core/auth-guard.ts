import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = () => {

  const router = inject(Router);

  // ✅ CHECK IF BROWSER
  if (typeof window !== 'undefined' && localStorage) {

    const token = localStorage.getItem('token');

    if (token) {
      return true;
    }
  }

  // ❌ NOT LOGGED IN
  alert('Please login first');
  router.navigate(['/']);
  return false;
};