import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './forgot-password.html',
  styleUrls: ['./forgot-password.css'],
})
export class ForgotPassword {
  email = '';
  isLoading = false;
  emailSent = false;
  error = '';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  requestPasswordReset() {
    if (!this.email) {
      this.error = 'Please enter your email';
      return;
    }

    this.isLoading = true;
    this.error = '';

    this.http.post('http://localhost:3000/forgot-password', { email: this.email }).subscribe({
      next: (response: any) => {
        this.isLoading = false;
        this.emailSent = true;
      },
      error: (err) => {
        this.isLoading = false;
        this.error = err.error?.message || 'Failed to send reset email';
      }
    });
  }

  backToLogin() {
    this.router.navigate(['/login']);
  }
}
