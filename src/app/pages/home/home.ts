import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  
  books: any[] = [];
  filteredBooks: any[] = [];
  searchQuery = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.http.get('http://localhost:3000/books', { withCredentials: true })
      .subscribe({
        next: (res: any) => {
          this.books = res;
          this.filteredBooks = res;
        },
        error: err => console.error('Error loading books:', err)
      });
  }

  searchBooks() {
    if (this.searchQuery.trim() === '') {
      this.filteredBooks = this.books;
      return;
    }
    const query = this.searchQuery.toLowerCase();
    this.filteredBooks = this.books.filter(book => 
      book.title.toLowerCase().includes(query) || 
      book.author.toLowerCase().includes(query)
    );
  }
 
  selectBook(book: any) {
    this.searchQuery = '';
    this.filteredBooks = [];
    window.open('http://localhost:3000' + book.fileUrl, '_blank');
  }


  getbooks() {
   
    window.location.href = '/bca';
  }
  getbcom(){
    window.location.href = '/bcom';
  }
  getmca(){
    window.location.href = '/mca';
  }
}