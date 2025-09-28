import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../core/api.config';
import { Trainer } from '../model/trainer.model';

@Injectable({ providedIn: 'root' })
export class TrainerService {
  private readonly baseUrl = `${API_BASE_URL}/trainers`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Trainer[]> { return this.http.get<Trainer[]>(this.baseUrl); }
  getById(id: number): Observable<Trainer> { return this.http.get<Trainer>(`${this.baseUrl}/${id}`); }
  create(payload: Omit<Trainer, 'trainerId'>): Observable<Trainer> { 
    console.log('TrainerService.create() called with:', payload);
    console.log('Making POST request to:', this.baseUrl);
    return this.http.post<Trainer>(this.baseUrl, payload); 
  }
  update(id: number, payload: Partial<Trainer>): Observable<Trainer> { return this.http.put<Trainer>(`${this.baseUrl}/${id}`, payload); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.baseUrl}/${id}`); }
}


