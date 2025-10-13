import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../core/api.config';
import { Booking } from '../model/booking.model';

@Injectable({ providedIn: 'root' })
export class BookingService {
  private readonly baseUrl = `${API_BASE_URL}/bookings`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Booking[]> { return this.http.get<Booking[]>(this.baseUrl); }
  getById(id: number): Observable<Booking> { return this.http.get<Booking>(`${this.baseUrl}/${id}`); }
  create(userId: number, scheduleId: number, payload: Omit<Booking, 'bookingId' | 'userId' | 'scheduleId'>): Observable<Booking> {
    return this.http.post<Booking>(`${this.baseUrl}/${userId}/${scheduleId}`, payload);
  }
  update(id: number, payload: Partial<Booking>): Observable<Booking> { return this.http.put<Booking>(`${this.baseUrl}/${id}`, payload); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.baseUrl}/${id}`); }

  // ✅ Admin Payment Management Methods
  getAllBookingsForAdmin(): Observable<Booking[]> {
    return this.http.get<Booking[]>(`${this.baseUrl}/admin/payments`);
  }

  updatePaymentStatus(bookingId: number, paymentStatus: string): Observable<Booking> {
    return this.http.put<Booking>(`${this.baseUrl}/${bookingId}/payment-status`, {
      paymentStatus: paymentStatus
    });
  }
}


