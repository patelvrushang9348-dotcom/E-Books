import { HttpClient } from '@angular/common/http';
import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';

export const bcomResolver: ResolveFn<any> = () => {
  
  const http = inject(HttpClient)
  return http.get('http://localhost:3000/books/category/bcom', {
    withCredentials: true
  });
};
