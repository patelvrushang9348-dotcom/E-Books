import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Auth } from '../../auth';

@Component({
  selector: 'app-nav',
  standalone:true,
  imports: [RouterModule,CommonModule],
  templateUrl: './nav.html',
  styleUrl: './nav.css',
})
export class Nav {

   menuOpen = false;
   
   constructor(public auth : Auth){}
   toggleMenu(){
    this.menuOpen = !this.menuOpen
   }
    closeMenu(){
      this.menuOpen = false;
    }

   }
