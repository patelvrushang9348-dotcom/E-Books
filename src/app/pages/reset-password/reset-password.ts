import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './reset-password.html',
  styleUrls: ['./reset-password.css'],
})
export class ResetPassword implements OnInit {
  token = '';
  newPassword = '';
  confirmPassword = '';
  isLoading = false;
  resetSuccess = false;
  tokenValid = false;
  error = '';

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      this.token = params['token'];
      if (this.token) {
        this.verifyToken();
      } else {
        this.error = 'No reset token provided';
      }
    });
  }

  verifyToken() {
    this.http.post('http://localhost:3000/verify-reset-token', { token: this.token }).subscribe({
      next: () => {
        this.tokenValid = true;
      },
      error: (err) => {
        this.error = err.error?.message || 'Invalid or expired reset token';
      }
    });
  }

  passwordsMatch(): boolean {
    return this.newPassword === this.confirmPassword;
  }

  resetPassword() {
    if (!this.newPassword || !this.confirmPassword) {
      this.error = 'Please enter and confirm your password';
      return;
    }

    if (!this.passwordsMatch()) {
      this.error = 'Passwords do not match';
      return;
    }

    if (this.newPassword.length < 6) {
      this.error = 'Password must be at least 6 characters';
      return;
    }

    this.isLoading = true;
    this.error = '';

    this.http.post('http://localhost:3000/reset-password', {
      token: this.token,
      newPassword: this.newPassword
    }).subscribe({
      next: (response: any) => {
        this.isLoading = false;
        this.resetSuccess = true;
      },
      error: (err) => {
        this.isLoading = false;
        this.error = err.error?.message || 'Failed to reset password';
      }
    });
  }

  navigateToLogin() {
    this.router.navigate(['/login']);
  }
}
