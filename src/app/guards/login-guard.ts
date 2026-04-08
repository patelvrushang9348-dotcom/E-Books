import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../auth';
import { map } from 'rxjs/operators';

interface LoggedInUser {
  email: string;
  role: 'user' | 'admin';
}

export const loginGuard: CanActivateFn = () => {
  const auth = inject(Auth);
  const router = inject(Router);

  return auth.user$.pipe(
    map((user: LoggedInUser | null) => {
      // If logged in, redirect to books page
      if (user) {
        router.navigate(['/books']);
        return false;
      }

      // Not logged in, allow access to login
      return true;
    })
  );
};