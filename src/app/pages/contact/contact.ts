import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact implements OnInit {

  name = '';
  email = '';
  message = '';

  apiUrl = "http://localhost:3000";

  constructor(private http: HttpClient) {}



  // LOAD LOGGED IN USER EMAIL
  ngOnInit() {

    this.http.get(`${this.apiUrl}/me`, {

      withCredentials: true

    }).subscribe({

      next: (res: any) => {

        if (res.loggedIn) {

          this.email = res.user.email;

        }

      },

      error: () => {

        alert("Please login first");

      }

    });

  }



  sendQuery() {

    if (!this.name || !this.message) {

      alert("Please Fill All Fields");

      return;

    }


    const data = {

      name: this.name,
      email: this.email,
      message: this.message

    };


    this.http.post(`${this.apiUrl}/contact`, data, {

      withCredentials: true

    }).subscribe({

      next: () => {

        alert("Query Sent Successfully");

        this.name = '';
        this.message = '';

      },

      error: () => {

        alert("Failed to Send Query");

      }

    });

  }

}
