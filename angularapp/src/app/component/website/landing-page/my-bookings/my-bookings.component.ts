import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { timeout, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { AuthService } from '../../../../service/auth.service';

interface Booking {
  bookingId: number;
  bookingStatus: string;
  user: {
    userId: number;
    name: string;
    email: string;
    phone: string;
  };
  schedule: {
    scheduleId: number;
    date: string;
    startTime: string;
    endTime: string;
    yogaClass: {
      classId: number;
      className: string;
      description: string;
      duration: number;
      capacity: number;
    };
    trainer: {
      trainerId: number;
      name: string;
      email: string;
      specialization: string;
    };
  };
}


@Component({
  selector: 'app-my-bookings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="my-bookings-container">
      <div class="bookings-header">
        <h2>My Bookings</h2>
        <p>View and manage your yoga class bookings</p>
      </div>

      <!-- Email Lookup Form (only show if not authenticated) -->
      <div *ngIf="!userEmail" class="email-lookup">
        <div class="input-group">
          <input 
            type="email" 
            [(ngModel)]="userEmail" 
            placeholder="Enter your email address"
            class="email-input"
          >
          <button (click)="loadBookings()" class="lookup-btn" [disabled]="!userEmail || loading">
            <span *ngIf="loading">Loading...</span>
            <span *ngIf="!loading">View My Bookings</span>
          </button>
        </div>
      </div>

      <!-- Loading State -->
      <div *ngIf="loading" class="loading">
        <div class="spinner"></div>
        <p>Loading your bookings...</p>
      </div>

      <!-- Error Message -->
      <div *ngIf="errorMessage" class="error-message">
        <p>{{ errorMessage }}</p>
      </div>



      <!-- Bookings List -->
      <div *ngIf="bookings.length > 0 && !loading" class="bookings-list">
        <div *ngFor="let booking of bookings" class="booking-card" 
             [class.cancelled]="booking.bookingStatus === 'CANCELLED'">
          
          <div class="booking-header">
            <h3>{{ booking.schedule.yogaClass.className || 'Class Name Not Available' }}</h3>
            <span class="status-badge" [class]="getStatusClass(booking.bookingStatus)">
              {{ booking.bookingStatus }}
            </span>
          </div>

          <div class="booking-details">
            <div class="detail-row">
              <span class="label">Date:</span>
              <span class="value">{{ formatDate(booking.schedule.date || '') }}</span>
            </div>
            <div class="detail-row">
              <span class="label">Time:</span>
              <span class="value">{{ booking.schedule.startTime || 'N/A' }} - {{ booking.schedule.endTime || 'N/A' }}</span>
            </div>
            <div class="detail-row">
              <span class="label">Trainer:</span>
              <span class="value">{{ booking.schedule.trainer.name || 'N/A' }}</span>
            </div>
            <div class="detail-row">
              <span class="label">Duration:</span>
              <span class="value">{{ booking.schedule.yogaClass.duration || 'N/A' }} minutes</span>
            </div>
            <div class="detail-row">
              <span class="label">Booking ID:</span>
              <span class="value">#{{ booking.bookingId }}</span>
            </div>
          </div>

          <div class="booking-actions">
            <button 
              *ngIf="booking.bookingStatus !== 'CANCELLED'"
              (click)="cancelBooking(booking.bookingId)" 
              class="cancel-btn"
              [disabled]="cancellingBookingId === booking.bookingId">
              <span *ngIf="cancellingBookingId === booking.bookingId">Cancelling...</span>
              <span *ngIf="cancellingBookingId !== booking.bookingId">Cancel Booking</span>
            </button>
            <span *ngIf="booking.bookingStatus === 'CANCELLED'" class="cancelled-text">
              This booking has been cancelled
            </span>
          </div>
        </div>
      </div>

      <!-- No Bookings Message -->
      <div *ngIf="bookings.length === 0 && !loading && userEmail && !errorMessage" class="no-bookings">
        <div class="no-bookings-icon">📅</div>
        <h3>No bookings found</h3>
        <p>You don't have any bookings with this email address.</p>
        <p>Make sure you're using the same email you used when booking.</p>
      </div>
    </div>
  `,
  styles: [`
    .my-bookings-container {
      max-width: 800px;
      margin: 0 auto;
      padding: 30px;
      background: rgba(0, 0, 0, 0.8);
      backdrop-filter: blur(20px);
      border-radius: 20px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 8px 32px rgba(0,0,0,0.6);
    }

    .bookings-header {
      text-align: center;
      margin-bottom: 40px;
    }

    .bookings-header h2 {
      font-size: 2.5rem;
      margin-bottom: 15px;
      background: linear-gradient(90deg, #00c6ff, #7b2ff7);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      font-weight: 700;
    }

    .bookings-header p {
      color: #ccc;
      font-size: 1.2rem;
    }

    .email-lookup {
      margin-bottom: 40px;
    }

    .input-group {
      display: flex;
      gap: 15px;
      max-width: 600px;
      margin: 0 auto;
    }

    .email-input {
      flex: 1;
      padding: 15px 20px;
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 15px;
      background: rgba(255, 255, 255, 0.08);
      color: #ffffff;
      font-size: 16px;
      backdrop-filter: blur(15px);
      transition: all 0.3s ease;
    }

    .email-input::placeholder {
      color: rgba(255, 255, 255, 0.6);
    }

    .email-input:focus {
      outline: none;
      border-color: #00c6ff;
      box-shadow: 0 0 0 2px rgba(0, 198, 255, 0.3), 0 0 20px rgba(0, 198, 255, 0.2);
    }

    .lookup-btn {
      padding: 15px 30px;
      background: linear-gradient(90deg, #00c6ff, #7b2ff7);
      color: #fff;
      border: none;
      border-radius: 15px;
      cursor: pointer;
      font-weight: 700;
      font-size: 16px;
      transition: all 0.3s ease;
      box-shadow: 0 0 15px #00c6ff, 0 0 25px #7b2ff7;
    }

    .lookup-btn:hover:not(:disabled) {
      transform: scale(1.05);
      box-shadow: 0 0 20px #00c6ff, 0 0 30px #7b2ff7;
    }

    .lookup-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    .loading {
      text-align: center;
      padding: 60px 20px;
    }

    .spinner {
      width: 50px;
      height: 50px;
      border: 4px solid rgba(255, 255, 255, 0.1);
      border-left: 4px solid #00c6ff;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 25px;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .loading p {
      color: #ccc;
      font-size: 1.1rem;
    }

    .error-message {
      background: rgba(239, 68, 68, 0.1);
      border: 1px solid rgba(239, 68, 68, 0.3);
      border-radius: 15px;
      padding: 20px;
      margin-bottom: 25px;
      text-align: center;
      backdrop-filter: blur(15px);
    }

    .error-message p {
      color: #fca5a5;
      margin: 0;
      font-weight: 500;
    }

    .bookings-list {
      display: flex;
      flex-direction: column;
      gap: 25px;
    }

    .booking-card {
      background: rgba(255, 255, 255, 0.08);
      backdrop-filter: blur(15px);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 20px;
      padding: 25px;
      transition: all 0.3s ease;
      box-shadow: 0 4px 15px rgba(0,0,0,0.2);
    }

    .booking-card:hover {
      transform: translateY(-5px) scale(1.02);
      box-shadow: 0 10px 30px rgba(0,198,255,0.2), 0 0 20px #00c6ff, 0 0 30px #7b2ff7;
      border-color: rgba(0, 198, 255, 0.3);
    }

    .booking-card.cancelled {
      opacity: 0.6;
      background: rgba(107, 114, 128, 0.1);
    }

    .booking-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
    }

    .booking-header h3 {
      color: #00e5ff;
      margin: 0;
      font-size: 1.5rem;
      font-weight: 600;
    }

    .status-badge {
      padding: 8px 16px;
      border-radius: 25px;
      font-size: 0.85rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .status-badge.confirmed {
      background: rgba(16, 185, 129, 0.2);
      color: #10b981;
      border: 1px solid rgba(16, 185, 129, 0.3);
      box-shadow: 0 0 10px rgba(16, 185, 129, 0.2);
    }

    .status-badge.cancelled {
      background: rgba(239, 68, 68, 0.2);
      color: #ef4444;
      border: 1px solid rgba(239, 68, 68, 0.3);
      box-shadow: 0 0 10px rgba(239, 68, 68, 0.2);
    }

    .booking-details {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 15px;
      margin-bottom: 25px;
    }

    .detail-row {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 8px 0;
    }

    .detail-row .label {
      color: #ccc;
      font-weight: 500;
      font-size: 0.95rem;
    }

    .detail-row .value {
      color: #ffffff;
      font-weight: 600;
      font-size: 1rem;
    }

    .booking-actions {
      text-align: right;
    }

    .cancel-btn {
      background: linear-gradient(135deg, #ef4444, #dc2626);
      color: white;
      border: none;
      padding: 12px 24px;
      border-radius: 12px;
      cursor: pointer;
      font-weight: 700;
      font-size: 14px;
      transition: all 0.3s ease;
      box-shadow: 0 0 15px rgba(239, 68, 68, 0.3);
    }

    .cancel-btn:hover:not(:disabled) {
      transform: scale(1.05);
      box-shadow: 0 0 20px rgba(239, 68, 68, 0.4);
    }

    .cancel-btn:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    .cancelled-text {
      color: #9ca3af;
      font-style: italic;
      font-size: 1rem;
    }

    .no-bookings {
      text-align: center;
      padding: 60px 20px;
    }

    .no-bookings-icon {
      font-size: 5rem;
      margin-bottom: 25px;
      opacity: 0.7;
    }

    .no-bookings h3 {
      color: #ffffff;
      margin-bottom: 15px;
      font-size: 1.5rem;
      background: linear-gradient(90deg, #00c6ff, #7b2ff7);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .no-bookings p {
      color: #ccc;
      margin-bottom: 15px;
      font-size: 1.1rem;
      line-height: 1.6;
    }

    @media (max-width: 768px) {
      .my-bookings-container {
        margin: 10px;
        padding: 20px;
      }

      .input-group {
        flex-direction: column;
      }

      .booking-details {
        grid-template-columns: 1fr;
      }

      .detail-row {
        flex-direction: column;
        align-items: flex-start;
        gap: 5px;
      }

      .booking-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
      }
    }
  `]
})
export class MyBookingsComponent implements OnInit {
  userEmail: string = '';
  bookings: Booking[] = [];
  loading: boolean = false;
  errorMessage: string = '';
  cancellingBookingId: number | null = null;

  constructor(
    private http: HttpClient, 
    private cdr: ChangeDetectorRef,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // Check if user is authenticated and load their email
    if (this.authService.isAuthenticated()) {
      const currentUser = this.authService.getCurrentUser();
      if (currentUser) {
        this.userEmail = currentUser.email;
        console.log('User authenticated, loading bookings for:', this.userEmail);
        this.loadBookings();
      }
    }
  }


  loadBookings(): void {
    if (!this.userEmail.trim()) {
      this.errorMessage = 'Please enter your email address';
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.bookings = [];

    console.log('Loading bookings for email:', this.userEmail);

    this.http.get<Booking[]>(`/api/bookings/user/${encodeURIComponent(this.userEmail)}`)
      .pipe(
        timeout(10000), // 10 second timeout
        catchError(error => {
          console.error('HTTP Error:', error);
          return of(null);
        })
      )
      .subscribe({
        next: (bookings) => {
          if (bookings === null) {
            this.errorMessage = 'Request timed out. Please check your connection and try again.';
            this.loading = false;
            return;
          }
          
          this.bookings = bookings;
          this.loading = false;
          
          // Force change detection
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error('Error loading bookings:', error);
          console.error('Error details:', error.error);
          console.error('Error status:', error.status);
          
          if (error.status === 0) {
            this.errorMessage = 'Cannot connect to server. Please make sure the backend is running on localhost:8080';
          } else if (error.status === 404) {
            this.errorMessage = 'No bookings found for this email address.';
          } else if (error.error && error.error.error) {
            this.errorMessage = error.error.error;
          } else {
            this.errorMessage = 'Failed to load bookings. Please check your email address and try again.';
          }
          this.loading = false;
          this.cdr.detectChanges();
        }
      });
  }

  cancelBooking(bookingId: number): void {
    if (!confirm('Are you sure you want to cancel this booking? This action cannot be undone.')) {
      return;
    }

    this.cancellingBookingId = bookingId;

    this.http.put(`/api/bookings/cancel/${bookingId}`, {})
      .subscribe({
        next: (response) => {
          console.log('Booking cancelled:', response);
          // Update the booking status in the local array
          const booking = this.bookings.find(b => b.bookingId === bookingId);
          if (booking) {
            booking.bookingStatus = 'CANCELLED';
          }
          this.cancellingBookingId = null;
          alert('Booking cancelled successfully!');
        },
        error: (error) => {
          console.error('Error cancelling booking:', error);
          this.cancellingBookingId = null;
          alert('Failed to cancel booking. Please try again.');
        }
      });
  }

  getStatusClass(status: string): string {
    return status.toLowerCase();
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}
