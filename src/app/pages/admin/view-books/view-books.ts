import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { finalize } from 'rxjs/operators';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-view-books',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './view-books.html',
  styleUrl: './view-books.css',
})
export class ViewBooks {

  books:any[]=[];
  loading:boolean = true;
  message ='';
  error ='';
  deletingIds = new Set<string>();

  constructor(private http : HttpClient, private route :ActivatedRoute, private router: Router, private cdr: ChangeDetectorRef){
    this.books = this.route.snapshot.data['Books'];
    this.loading = false;
  } 

  isDeleting = false;

loadBooks() {
  this.loading = true;
  this.error = '';
  this.http.get<any[]>('http://localhost:3000/books', {
    withCredentials: true
  }).pipe(
    finalize(() => this.loading = false)
  ).subscribe({
    next: data => {
      this.books = data;
      // ensure view updates after books load
      try { this.cdr.detectChanges(); } catch (e) {}
    },
    error: () => {
      this.error = 'Failed to reload books';
    }
  });
}

deleteBook(id: string) {
  if (this.deletingIds.has(id)) return;
  if (!confirm('Delete this book?')) return;

  this.deletingIds.add(id);

  this.http.delete(`http://localhost:3000/books/${id}`, {
    withCredentials: true
  }).pipe(
    finalize(() => this.deletingIds.delete(id))
  ).subscribe({
    next: () => {
      this.message = 'Book deleted successfully';
      this.error = '';
      console.log('delete success');
      this.loadBooks();
      // ensure message is shown immediately
      try { this.cdr.detectChanges(); } catch (e) {}
      // show success briefly
      setTimeout(() => {
        this.message = '';
        try { this.cdr.detectChanges(); } catch (e) {}
      }, 3000);
    },
    error: err => {
      this.error = err.error?.message || 'Delete failed';
      this.message = '';
    }
  });
  
}

startEdit(book: any) {
  this.router.navigate(['/admin/updatebooks', book._id]);
}

}