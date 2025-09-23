import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../core/api.config';
import { Payment } from '../model/payment.model';

@Injectable({ providedIn: 'root' })
export class PaymentService {
  private readonly baseUrl = `${API_BASE_URL}/payments`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Payment[]> { return this.http.get<Payment[]>(this.baseUrl); }
  getById(id: number): Observable<Payment> { return this.http.get<Payment>(`${this.baseUrl}/${id}`); }
  create(payload: Omit<Payment, 'paymentId'>): Observable<Payment> { return this.http.post<Payment>(this.baseUrl, payload); }
  update(id: number, payload: Partial<Payment>): Observable<Payment> { return this.http.put<Payment>(`${this.baseUrl}/${id}`, payload); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.baseUrl}/${id}`); }
}


