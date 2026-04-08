import { Component, ViewChild, ElementRef, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { form } from '@angular/forms/signals';

@Component({
  standalone: true,
  selector: 'app-add-book',
  imports: [CommonModule, FormsModule],
  templateUrl: './add-book.html',
  styleUrl: './add-book.css'
})
export class AddBook {
  @ViewChild('bookFileInput') bookFileInput!: ElementRef;
  @ViewChild('coverFileInput') coverFileInput!: ElementRef;

  title = '';
  author = '';
  description = '';
  category = '';
  selectedFile!: File;
  coverFile!: File;
  message = '';
  error = '';
  isUploading = false;

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  onCoverSelected(event: any) {
    this.coverFile = event.target.files[0];
  }

  uploadBook() {
    if (!this.title || !this.author || !this.category || !this.selectedFile || !this.coverFile) {
      this.error = 'Title, Author, Category, Book file and Cover image are required';
      return;
    }

    this.isUploading = true;
    this.error = '';
    this.message = '';

    const formData = new FormData();
    formData.append('title', this.title);
    formData.append('author', this.author);
    formData.append('description', this.description);
    formData.append('category', this.category);
    formData.append('book', this.selectedFile);
    formData.append('cover', this.coverFile);

    this.http.post('http://localhost:3000/books/upload', formData, {
      withCredentials: true
    }).subscribe({
      next: () => {
        // Step 1: Clear form immediately
        this.title = '';
        this.author = '';
        this.description = '';
        this.category = '';
        this.selectedFile = null as any;
        this.coverFile = null as any;
        
        // Clear file inputs
        if (this.bookFileInput) {
          this.bookFileInput.nativeElement.value = '';
        }
        if (this.coverFileInput) {
          this.coverFileInput.nativeElement.value = '';
        }
        
        // Step 2: Stop uploading and show success
        this.isUploading = false;
        this.message = 'Book uploaded successfully';
        this.error = '';
        
        // Force Angular to detect changes
        this.cdr.markForCheck();
        
        // Step 3: Clear success message after 3 seconds
        setTimeout(() => {
          this.message = '';
          this.cdr.markForCheck();
        }, 3000);
      },
      error: err => {
        this.error = err.error?.message || 'Upload failed';
        this.message = '';
        this.isUploading = false;
        this.cdr.markForCheck();
      }
    });
  }
}