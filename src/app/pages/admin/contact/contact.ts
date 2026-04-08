import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-contact',
  standalone:true,
  imports: [CommonModule,RouterModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  contact: any[] = [];
  loading = true;
  error = '';
  private api = 'http://localhost:3000';

  constructor(private route : ActivatedRoute, private http: HttpClient){
    const data = this.route.snapshot.data['Contact'];
    if (data) {
      this.contact = data;
    } else {
      this.error = 'Failed to load contact messages';
    }
    this.loading = false;
  }

  deleteMessage(id: string, index: number) {
    if (confirm('Are you sure you want to delete this message?')) {
      this.error = ''; // Clear previous error
      this.http.delete(`${this.api}/admin/contact/${id}`, { withCredentials: true })
        .subscribe({
          next: () => {
            this.contact.splice(index, 1);
            this.error = ''; // Clear error on success
          },
          error: (err) => {
            this.error = 'Failed to delete message';
            console.error(err);
          }
        });
    }
  }

}
