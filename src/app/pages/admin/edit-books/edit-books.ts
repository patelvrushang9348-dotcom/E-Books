import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-books',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './edit-books.html',
  styleUrl: './edit-books.css',
})
export class EditBooks implements OnInit {

  title = '';
  author = '';
  description = '';
  category = '';

  coverPhoto: File | null = null;
  pdf: File | null = null;

  selectedBookId = '';

  message = '';
  error = '';

  apiUrl = 'http://localhost:3000';

  constructor(
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  onCoverPhotoSelected(event: any) {
    this.coverPhoto = event.target.files[0];
  }

  onPdfSelected(event: any) {
    this.pdf = event.target.files[0];
  }

  // LOAD BOOK WHEN PAGE OPENS
  ngOnInit() {

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {

      this.selectedBookId = id;

      this.loadBook(id);

    } else {

      this.error = "Book ID not found";

    }

  }


  // GET SINGLE BOOK
  loadBook(id: string) {

    this.http.get(`${this.apiUrl}/books/${id}`, {

      withCredentials: true

    }).subscribe({

      next: (book: any) => {

        this.title = book.title;
        this.author = book.author;
        this.description = book.description;
        this.category = book.category;
       

        this.error = ''; // Clear any previous error

      },

      error: () => {

        this.error = "Failed to load book";

      }

    });

  }



  // UPDATE BOOK
 updateBook() {

  if (!this.selectedBookId) {
    alert("Book ID missing");
    return;
  }

  this.error = ''; // Clear previous errors

  const formData = new FormData();

  formData.append('title', this.title);
  formData.append('author', this.author);
  formData.append('description', this.description);
  formData.append('category', this.category);

  // ✅ MUST MATCH MULTER NAME
  if (this.coverPhoto) {
    formData.append('cover', this.coverPhoto);
  }

  if (this.pdf) {
    formData.append('book', this.pdf);
  }

  this.http.put(
    `${this.apiUrl}/books/${this.selectedBookId}`,
    formData,
    { withCredentials: true }
  ).subscribe({

    next: (res) => {

      console.log(res);

      this.message = "Book updated successfully";

      // Clear file selections after successful update
      this.coverPhoto = null;
      this.pdf = null;

    },

    error: (err) => {

      console.log(err);

      this.error = "Update failed";

    }

  });

}


}
