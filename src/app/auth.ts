import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, firstValueFrom } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private api = 'http://localhost:3000';

  user$ = new BehaviorSubject<any>(null);

  constructor(private http: HttpClient, private router : Router
  ) {}

  // check session on app load
  checkSession(): Promise<void> {
    return firstValueFrom(this.http.get<any>(`${this.api}/me`, { withCredentials: true }))
      .then(res => {
        if (res.loggedIn) {
          this.user$.next(res.user);
        } else {
          this.user$.next(null);
        }
      })
      .catch(() => {
        this.user$.next(null);
      });
  }

  login(email: string, password: string, rememberMe: boolean) {
  return this.http.post(
    'http://localhost:3000/login',
    { email, password, rememberMe },
    { withCredentials: true }
  );
}


  logout() {
    this.http.post(`${this.api}/logout`, {}, { withCredentials: true })
      .subscribe(() => {
        this.user$.next(null);
        this.router.navigate(['/login']);
      });
  }
}
