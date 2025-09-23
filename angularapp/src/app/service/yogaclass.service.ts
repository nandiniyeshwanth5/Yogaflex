import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../core/api.config';
import { YogaClass } from '../model/yogaclass.model';

@Injectable({ providedIn: 'root' })
export class YogaClassService {
  private readonly baseUrl = `${API_BASE_URL}/classes`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<YogaClass[]> { return this.http.get<YogaClass[]>(this.baseUrl); }
  getById(id: number): Observable<YogaClass> { return this.http.get<YogaClass>(`${this.baseUrl}/${id}`); }
  create(payload: Omit<YogaClass, 'classId'>): Observable<YogaClass> { return this.http.post<YogaClass>(this.baseUrl, payload); }
  update(id: number, payload: Partial<YogaClass>): Observable<YogaClass> { return this.http.put<YogaClass>(`${this.baseUrl}/${id}`, payload); }
  delete(id: number): Observable<void> { return this.http.delete<void>(`${this.baseUrl}/${id}`); }
}


