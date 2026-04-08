import { Component } from '@angular/core';
import { Book } from '../../services/book';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-bca',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './bca.html',
  styleUrl: './bca.css',
})
export class Bca {

  books: any[] = [];
  pdfUrl: SafeResourceUrl | null = null;
  constructor(private route : ActivatedRoute , private sanitizer : DomSanitizer , private http : HttpClient,private router : Router){
    this.books = this.route.snapshot.data['bca'];
  }

  openPDF(book: any) {

  const url = 'http://localhost:3000' + book.fileUrl;

  this.pdfUrl = this.sanitizer
    .bypassSecurityTrustResourceUrl(url);

}


closePDF(){

  this.pdfUrl = null;

}

 download(book: any) {

  // Check login session
  this.http.get('http://localhost:3000/me', {

    withCredentials: true

  }).subscribe({

    next: (res: any) => {

      if (res.loggedIn) {

        // ✅ Allow download
        const filename = book.fileUrl.split('/').pop();
        const link = document.createElement('a');

        link.href =
          'http://localhost:3000/download/books/' + filename;

        link.download = book.title + '.pdf';

        link.click();

      }

      else {

        // ❌ Redirect to login
        alert("Please login to download");

        this.router.navigate(['/login']);

      }

    },

    error: () => {

      alert("Please login first");

      this.router.navigate(['/login']);

    }

  });

}
}