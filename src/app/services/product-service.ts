import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

 private apiUrl = 'https://localhost:44314/api';

  constructor(private http: HttpClient) {}

  addProduct(product: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/Product`, product);
  }

  getAllProducts(): Observable<any> {
    return this.http.get(`${this.apiUrl}/Product`);
  }

}
