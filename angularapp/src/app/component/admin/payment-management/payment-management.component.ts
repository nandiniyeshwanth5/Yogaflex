import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BookingService } from '../../../service/booking.service';
import { Booking } from '../../../model/booking.model';

@Component({
  selector: 'app-payment-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment-management.component.html',
  styleUrls: ['./payment-management.component.css']
})
export class PaymentManagementComponent implements OnInit {
  bookings: Booking[] = [];
  filteredBookings: Booking[] = [];
  selectedStatus: string = 'ALL';
  isLoading: boolean = false;
  errorMessage: string = '';

  constructor(
    private bookingService: BookingService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadBookings();
  }

  loadBookings(): void {
    this.isLoading = true;
    this.errorMessage = '';
    
    this.bookingService.getAllBookingsForAdmin().subscribe({
      next: (bookings) => {
        this.bookings = bookings;
        this.filteredBookings = bookings;
        this.isLoading = false;
        console.log('Loaded bookings for payment management:', bookings.length);
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading bookings:', error);
        this.errorMessage = 'Failed to load bookings. Please try again.';
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  filterByStatus(): void {
    if (this.selectedStatus === 'ALL') {
      this.filteredBookings = this.bookings;
    } else {
      this.filteredBookings = this.bookings.filter(booking => 
        booking.paymentStatus === this.selectedStatus
      );
    }
    this.cdr.detectChanges();
  }

  updatePaymentStatus(bookingId: number, newStatus: string): void {
    if (!confirm(`Are you sure you want to change payment status to ${newStatus}?`)) {
      return;
    }

    this.bookingService.updatePaymentStatus(bookingId, newStatus).subscribe({
      next: (updatedBooking) => {
        console.log('Payment status updated successfully:', updatedBooking);
        
        // Update the booking in the local array
        const index = this.bookings.findIndex(b => b.bookingId === bookingId);
        if (index !== -1) {
          this.bookings[index] = updatedBooking;
          this.filterByStatus(); // Refresh filtered list
        }
        
        alert(`Payment status updated to ${newStatus} successfully!`);
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error updating payment status:', error);
        alert('Failed to update payment status. Please try again.');
        this.cdr.detectChanges();
      }
    });
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'SUCCESS': return '#4CAF50'; // Green
      case 'PENDING': return '#FF9800'; // Orange
      case 'FAILED': return '#F44336'; // Red
      default: return '#757575'; // Gray
    }
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'SUCCESS': return '✅';
      case 'PENDING': return '⏳';
      case 'FAILED': return '❌';
      default: return '❓';
    }
  }

  formatDate(dateString: string): string {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return dateString;
    }
  }

  refreshData(): void {
    this.loadBookings();
    this.cdr.detectChanges();
  }

  // Computed properties for statistics
  get pendingCount(): number {
    return this.bookings.filter(b => b.paymentStatus === 'PENDING').length;
  }

  get successCount(): number {
    return this.bookings.filter(b => b.paymentStatus === 'SUCCESS').length;
  }

  get failedCount(): number {
    return this.bookings.filter(b => b.paymentStatus === 'FAILED').length;
  }

  // Helper methods to safely access nested properties
  getUserName(booking: Booking): string {
    return (booking.user as any)?.name || 'N/A';
  }

  getUserEmail(booking: Booking): string {
    return (booking.user as any)?.email || 'N/A';
  }

  getClassName(booking: Booking): string {
    return (booking.schedule as any)?.yogaClass?.className || 'N/A';
  }

  getClassDuration(booking: Booking): string {
    const duration = (booking.schedule as any)?.yogaClass?.duration;
    return duration ? `${duration} min` : 'N/A';
  }

  getScheduleDate(booking: Booking): string {
    return this.formatDate((booking.schedule as any)?.date || '');
  }

  getScheduleTime(booking: Booking): string {
    const startTime = (booking.schedule as any)?.startTime || 'N/A';
    const endTime = (booking.schedule as any)?.endTime || 'N/A';
    return `${startTime} - ${endTime}`;
  }

  getTrainerName(booking: Booking): string {
    return (booking.schedule as any)?.trainer?.name || 'N/A';
  }
}
