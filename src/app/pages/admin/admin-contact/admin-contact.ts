import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-admin-contact',
  standalone:true,
  imports: [CommonModule],
  templateUrl: './admin-contact.html',
  styleUrl: './admin-contact.css',
})
export class AdminContact {
contact: any[] = [];
  loading = true;

  constructor(private route : ActivatedRoute){
    this.contact = this.route.snapshot.data['admin-contact']
    this.loading = true;
  }
}
