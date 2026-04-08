import { Component, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [CommonModule,RouterModule, FormsModule],
  templateUrl: './books.html',
  styleUrl: './books.css',
})
export class Books {

  books: any[] = [];
  loading = true;
  pdfUrl : SafeResourceUrl | null = null;
  error = '';
  searchTerm = '';

  constructor(private http: HttpClient,private route: ActivatedRoute,
    private sanitizer : DomSanitizer,
    private router : Router
  ) {
    this.books = this.route.snapshot.data['Books'];
  }

  get filteredBooks() {
    if (!this.searchTerm) {
      return this.books;
    }
    return this.books.filter(book =>
      book.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      book.description.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  openPDF(book: any) {
    const url ='http://localhost:3000' + book.fileUrl;
    this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  closePDF(){
    this.pdfUrl = null;
  }

  download(book: any) {
    const link = document.createElement('a');
    link.href = 'http://localhost:3000' + book.fileUrl;
    link.download = book.title;
    link.click();
  }
  
}
