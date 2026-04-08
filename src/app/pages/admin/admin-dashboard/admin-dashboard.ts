import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard {

  stats : any;
  constructor(private route : ActivatedRoute,
    private router:Router
  ){
    this.stats = this.route.snapshot.data['stats'];
  }

  getUsers(){
    this.router.navigate(['/admin/users']);
  }
  getBooks(){
    this.router.navigate(['/admin/view-books']);
  }
}
