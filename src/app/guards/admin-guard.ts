import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Auth } from '../auth';
import { map } from 'rxjs/operators';

interface LoggedInUser {
  email: string;
  role: 'user' | 'admin';
}

export const adminGuard: CanActivateFn = () => {

  const auth = inject(Auth);
  const router = inject(Router);

  return auth.user$.pipe(
    map((user: LoggedInUser | null) => {

      // ❌ not logged in
      if (!user) {
        router.navigate(['/']);
        return false;
      }

      // ❌ not admin
      if (user.role !== 'admin') {
        router.navigate(['/']);
        return false;
      }

      // ✅ admin
      return true;
    })
  );
};
