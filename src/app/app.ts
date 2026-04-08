import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

import { Nav } from './pages/nav/nav';
import { Auth } from './auth';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, Nav],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  showNavbar = true;   // 👈 control navbar

  constructor(
    private auth: Auth,
    private router: Router
  ) {}

  ngOnInit() {
    // listen to route change
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {

        // hide navbar on admin routes
        this.showNavbar = !event.url.startsWith('/admin');

      });
  }
}
