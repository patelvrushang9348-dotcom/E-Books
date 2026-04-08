import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Book {
  api ='http://localhost:3000';

  constructor(private http : HttpClient){}

  getbooks(){
    return this.http.get<any[]>(`${this.api}/books`);
  }
  uploadBook(data : FormData){
    return this.http.post(`${this.api}/books/uploads`,data,{withCredentials:true});
  }
}
