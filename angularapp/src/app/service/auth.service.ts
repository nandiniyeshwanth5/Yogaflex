import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

export interface User {
  userId: number;
  name: string;
  email: string;
  phone?: string;
  membershipType: string;
}

export interface SignupRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
  membershipType: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  message: string;
  success: boolean;
  userId: number;
  name: string;
  email: string;
  membershipType: string;
  user: User;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = '/api/users';
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    // Check if user is already logged in (from localStorage)
    this.loadUserFromStorage();
  }

  private loadUserFromStorage(): void {
    const userData = localStorage.getItem('currentUser');
    if (userData) {
      try {
        const user = JSON.parse(userData);
        this.currentUserSubject.next(user);
        console.log('AuthService: User loaded from storage:', user.name);
      } catch (error) {
        console.error('AuthService: Error parsing user data from storage:', error);
        localStorage.removeItem('currentUser');
      }
    }
  }

  login(email: string, password: string): Observable<LoginResponse> {
    const credentials: LoginRequest = { email, password };
    return this.http.post<LoginResponse>(`${this.baseUrl}/login`, credentials);
  }

  signup(userData: SignupRequest): Observable<any> {
    return this.http.post(`${this.baseUrl}/signup`, userData);
  }

  forgotPassword(email: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/forgot-password`, { email });
  }

  resetPassword(email: string, token: string, newPassword: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/reset-password`, { email, token, newPassword });
  }

  setCurrentUser(user: User): void {
    this.currentUserSubject.next(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    console.log('AuthService: User logged in:', user.name);
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return this.currentUserSubject.value !== null;
  }

  logout(): void {
    this.currentUserSubject.next(null);
    localStorage.removeItem('currentUser');
    console.log('AuthService: User logged out');
    this.router.navigate(['/landing']);
  }

  // Method to handle authentication redirect
  requireAuth(redirectUrl?: string): void {
    if (!this.isAuthenticated()) {
      // Store the intended destination
      if (redirectUrl) {
        localStorage.setItem('redirectUrl', redirectUrl);
      }
      this.router.navigate(['/login']);
    }
  }

  // Method to handle post-login redirect
  handlePostLoginRedirect(): void {
    const redirectUrl = localStorage.getItem('redirectUrl');
    if (redirectUrl) {
      localStorage.removeItem('redirectUrl');
      this.router.navigateByUrl(redirectUrl);
    } else {
      this.router.navigate(['/landing']);
    }
  }
}