import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../auth';
import { map } from 'rxjs/operators';

interface LoggedInUser {
  email: string;
  role: 'user' | 'admin';
}

export const authGuard: CanActivateFn = () => {

  const auth = inject(Auth);
  const router = inject(Router);

  return auth.user$.pipe(
    map((user: LoggedInUser | null) => {

      // ❌ not logged in - redirect to login
      if (!user) {
        router.navigate(['/login']);
        return false;
      }

      // ✅ logged in
      return true;
    })
  );
};