import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, Router, } from '@angular/router';

@Component({
  selector: 'app-bcom',
  standalone:true,
  imports: [CommonModule,],
  templateUrl: './bcom.html',
  styleUrl: './bcom.css',
})
export class Bcom {

  
  books: any[] = [];
  pdfUrl :SafeResourceUrl | null = null;
  constructor(private route : ActivatedRoute,
    private sanitizer : DomSanitizer,
    private http : HttpClient,
    private router : Router
    
  ){
    this.books = this.route.snapshot.data['bcom'];
  }

  
  openPDF(book:any) {
    const url = 'http://localhost:3000' + book.fileUrl;
    this.pdfUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
  }

  closePDF(){
    this.pdfUrl = null;
  }
  download(book: any) {
    const filename = book.fileUrl.split('/').pop();
    const link = document.createElement('a');
    link.href = 'http://localhost:3000/download/books/' + filename;
    link.download = book.title + '.pdf';
    link.click();
  }  
}
