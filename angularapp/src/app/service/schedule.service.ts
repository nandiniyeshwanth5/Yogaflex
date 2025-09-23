import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../core/api.config';
import { Schedule } from '../model/schedule.model';

@Injectable({ providedIn: 'root' })
export class ScheduleService {
  private readonly baseUrl = `${API_BASE_URL}/schedules`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Schedule[]> { return this.http.get<Schedule[]>(this.baseUrl); }
  getById(id: number): Observable<Schedule> { return this.http.get<Schedule>(`${this.baseUrl}/${id}`); }
  create(payload: Omit<Schedule, 'scheduleId'>): Observable<Schedule> { return this.http.post<Schedule>(this.baseUrl, payload); }
  update(id: number, payload: Partial<Schedule>): Observable<Schedule> { return this.http.put<Schedule>(`${this.baseUrl}/${id}`, payload); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.baseUrl}/${id}`); }
}


