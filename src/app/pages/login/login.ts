import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../auth';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email   ='';
  password = '';
  rememberMe = false;
  error='';
  success='';

  constructor(
    private auth : Auth,
    private router :Router
  ){}

  login() {
  this.auth.login(this.email, this.password, this.rememberMe)
    .subscribe({
      next: (res: any) => {
        // Immediately update client auth state so authGuard passes without waiting for /me round-trip
        if (res && res.user) {
          this.auth.user$.next(res.user);
        }

        this.router.navigate(['/books']);
        this.success = 'Login successful!';
      },
      error: () => {
        this.error = 'Invalid email or password';
      }
    });
}


  

}
