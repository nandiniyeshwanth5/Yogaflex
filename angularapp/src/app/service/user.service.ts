import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../core/api.config';
import { User } from '../model/user.model';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly baseUrl = `${API_BASE_URL}/users`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<User[]> { return this.http.get<User[]>(this.baseUrl); }
  getById(id: number): Observable<User> { return this.http.get<User>(`${this.baseUrl}/${id}`); }
  getByEmail(email: string): Observable<User> { return this.http.get<User>(`${this.baseUrl}/email/${encodeURIComponent(email)}`); }
  create(payload: Omit<User, 'userId'>): Observable<User> { 
    return this.http.post<User>(this.baseUrl, payload); 
  }
  update(id: number, payload: Partial<User>): Observable<User> { return this.http.put<User>(`${this.baseUrl}/${id}`, payload); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.baseUrl}/${id}`); }
}


