import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users-list.html',
  styleUrl: './users-list.css',
})
export class UsersList {

  users: any[] = [];
  loading = true;

  showConfirm = false;
  selectedUserId = '';

  successMessage = '';
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient  
  ) {
    this.users = this.route.snapshot.data['users'];
    this.loading = false;
  }

  // Open modal
  openDeleteModal(id: string) {
    this.selectedUserId = id;
    this.showConfirm = true;
  }

  // Close modal
  closeModal() {
    this.showConfirm = false;
    this.selectedUserId = '';
  }

  // Delete user
  confirmDelete() {
    this.http.delete(
      `http://localhost:3000/admin/users/${this.selectedUserId}`,
      { withCredentials: true }
    ).subscribe({
      next: () => {
        this.users = this.users.filter(u => u._id !== this.selectedUserId);

        this.successMessage = 'User deleted successfully';
        this.errorMessage = '';
        this.closeModal();

        setTimeout(() => {
          this.successMessage = '';
        }, 2500);
      },
      error: err => {
        this.errorMessage = err.error?.message || 'Delete failed';
        this.closeModal();

        setTimeout(() => {
          this.errorMessage = '';
        }, 2500);
      }
    });
  }
}
