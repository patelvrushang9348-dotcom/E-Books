import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router,NavigationEnd, RouterModule } from '@angular/router';
import { Auth } from '../../../auth';
import { filter } from 'rxjs';

@Component({
  selector: 'app-admin-layout',
  imports: [CommonModule,RouterModule],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout {

  constructor(
    private auth : Auth,
    private router : Router
  ){}  

  logout(){
    this.auth.logout();
    this.router.navigate(['./']);
  }
}
