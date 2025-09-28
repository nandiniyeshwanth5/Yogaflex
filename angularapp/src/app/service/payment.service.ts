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
  create(payload: { userId: number; bookingId: number; amount: number; paymentMethod: string; paymentDate: string; status: string }): Observable<Payment> {
    const body = {
      user: { userId: payload.userId },
      booking: { bookingId: payload.bookingId },
      amount: payload.amount,
      paymentMethod: payload.paymentMethod,
      paymentDate: payload.paymentDate,
      status: payload.status
    };
    return this.http.post<Payment>(this.baseUrl, body as any);
  }
  update(id: number, payload: Partial<Payment> & { userId?: number; bookingId?: number }): Observable<Payment> {
    const body: any = { ...payload };
    if (payload.userId !== undefined) body.user = { userId: payload.userId };
    if (payload.bookingId !== undefined) body.booking = { bookingId: payload.bookingId };
    delete (body as any).userId;
    delete (body as any).bookingId;
    return this.http.put<Payment>(`${this.baseUrl}/${id}`, body);
  }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.baseUrl}/${id}`); }
}


