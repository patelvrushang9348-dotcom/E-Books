import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [RouterModule, CommonModule, FormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css'],
})
export class Signup {

  //  FORM FIELDS
  name = '';
  email = '';
  password = '';
  confirmPassword = '';

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  //  PASSWORD MATCH CHECK
  passwordsMatch(): boolean {
    return this.password === this.confirmPassword;
  }

  //  SIGNUP FUNCTION
  signup() {
    if (!this.passwordsMatch()) {
      return;
    }

    this.http.post('http://localhost:3000/signup', {
      name: this.name,
      email: this.email,
      password: this.password
    }, {
      withCredentials: true
    }).subscribe({
      next: () => {
        alert('Signup successful! Please login.');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        alert(err.error?.message || 'Signup failed');
      }
    });
  }
}
