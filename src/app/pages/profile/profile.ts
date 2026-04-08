import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {

  user: any = {};
  editMode = false;
  success = '';
  error = '';
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit() {
  const data = this.route.snapshot.data['profile'];

  if (!data) {
    this.error = 'Not logged in';
    this.loading = false;
    return;
  }

  this.user = data;
  this.loading = false;
}

  enableEdit() {
    this.editMode = true;
    this.success = '';
  }

  cancel() {
    this.editMode = false;
    this.user = this.route.snapshot.data['profile'];  // reset changes
  }

  save() {
    this.http.put(
      'http://localhost:3000/profile',
      { name: this.user.name, email: this.user.email },
      { withCredentials: true }
    ).subscribe({
      next: () => {
        this.success = 'Profile updated';

        // 🔥 reload route to refresh resolver data
        this.router.navigateByUrl('/').then(() => {
          this.router.navigate(['/profile']);
        });
      },
      error: () => {
        this.error = 'Update failed';
      }
    });
    this.goBack();
  }
  goBack() {
    history.back();
  }
}
