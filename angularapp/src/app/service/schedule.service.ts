import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../core/api.config';
import { Schedule } from '../model/schedule.model';

@Injectable({ providedIn: 'root' })
export class ScheduleService {
  private readonly baseUrl = `${API_BASE_URL}/schedules`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Schedule[]> { return this.http.get<Schedule[]>(`${this.baseUrl}/details`); }
  getById(id: number): Observable<Schedule> { return this.http.get<Schedule>(`${this.baseUrl}/${id}`); }
  create(payload: { yogaClassId: number; trainerId: number; date: string; startTime: string; endTime: string }): Observable<Schedule> {
    const body = {
      yogaClass: { classId: payload.yogaClassId },
      trainer: { trainerId: payload.trainerId },
      date: payload.date,
      startTime: payload.startTime,
      endTime: payload.endTime
    };
    return this.http.post<Schedule>(this.baseUrl, body as any);
  }
  update(id: number, payload: { date?: string; startTime?: string; endTime?: string; yogaClassId?: number; trainerId?: number }): Observable<Schedule> {
    const body: any = { ...payload };
    if (payload.yogaClassId !== undefined) body.yogaClass = { classId: payload.yogaClassId };
    if (payload.trainerId !== undefined) body.trainer = { trainerId: payload.trainerId };
    delete body.yogaClassId;
    delete body.trainerId;
    return this.http.put<Schedule>(`${this.baseUrl}/${id}`, body);
  }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.baseUrl}/${id}`); }
}


