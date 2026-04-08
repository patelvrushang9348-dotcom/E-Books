import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-mca',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mca.html',
  styleUrl: './mca.css',
})
export class Mca {

  books: any[] = [];
  constructor(private route : ActivatedRoute){
    this.books = this.route.snapshot.data['mca'];
  }

  open(book: any) {
    window.open('http://localhost:3000' + book.fileUrl, '_blank');
  }

  download(book: any) {
    const link = document.createElement('a');
    link.href = 'http://localhost:3000' + book.fileUrl;
    link.download = book.title;
    link.click();
  }

}
