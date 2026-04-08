import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core/primitives/di';
import { ResolveFn } from '@angular/router';

export const dashboardResolver: ResolveFn<any> = (route, state) => {
  const http = inject(HttpClient);

  return http.get('http://localhost:3000/admin/stats', {
    withCredentials: true
  });
};
