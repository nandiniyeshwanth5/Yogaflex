import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaymentService } from '../../../service/payment.service';
import { BookingService } from '../../../service/booking.service';
import { Payment } from '../../../model/payment.model';
import { Booking } from '../../../model/booking.model';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css'],
})
export class PaymentComponent implements OnInit {
  payments: Payment[] = [];
  validBookings: Booking[] = [];
  loading = {
    payments: false,
    bookings: false
  };
  error = {
    payments: '',
    bookings: ''
  };

  newPayment = {
    userId: 0,
    bookingId: 0,
    amount: 0,
    paymentMethod: 'UPI',
    paymentDate: '',
    status: 'Success'
  };

  constructor(
    private readonly paymentService: PaymentService,
    private readonly bookingService: BookingService,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadBookings();
    this.loadPayments();
  }

  loadBookings(): void {
    this.loading.bookings = true;
    this.error.bookings = '';

    this.bookingService.getAll().subscribe({
      next: (bookings) => {
        console.log('✅ All bookings:', bookings);
        // Filter for valid bookings (CONFIRMED status and not null)
        const confirmedBookings = bookings.filter(booking => 
          booking?.bookingId && 
          booking.bookingStatus === 'CONFIRMED' &&
          booking.paymentStatus !== 'SUCCESS'
        );
        
        // Then check against existing payments
        this.paymentService.getAll().subscribe({
          next: (payments) => {
            const paidBookingIds = new Set(payments.map(p => p.booking.bookingId));
            this.validBookings = confirmedBookings.filter(b => !paidBookingIds.has(b.bookingId));
            this.loading.bookings = false;
            console.log('Available bookings for payment:', this.validBookings);
            this.cdr.detectChanges();
          },
          error: (err) => {
            console.error('Error loading payments:', err);
            this.error.bookings = 'Error loading payment data';
            this.loading.bookings = false;
            this.cdr.detectChanges();
          }
        });
      },
      error: (error) => {
        console.error('❌ Error loading bookings:', error);
        this.error.bookings = 'Error loading booking data';
        this.loading.bookings = false;
        this.cdr.detectChanges();
      }
    });
  }

  loadPayments(): void {
    this.loading.payments = true;
    this.error.payments = '';
    
    console.log('Loading payments...');
    this.paymentService.getAll().subscribe({
      next: (payments) => {
        console.log('✅ Payments loaded successfully:', payments);
        this.payments = payments;
        this.loading.payments = false;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('❌ Error loading payments:', error);
        this.error.payments = 'Error loading payments';
        this.loading.payments = false;
        this.cdr.detectChanges();
      }
    });
  }

  createPayment(): void {
    const { userId, bookingId, amount, paymentMethod, paymentDate, status } = this.newPayment;
    if (!userId || !bookingId || !amount || !paymentMethod || !paymentDate || !status) {
      alert('Please fill all fields');
      return;
    }

    const parsedUserId = typeof userId === 'string' ? parseInt(userId, 10) : userId;
    const parsedBookingId = typeof bookingId === 'string' ? parseInt(bookingId, 10) : bookingId;

    if (isNaN(parsedUserId) || isNaN(parsedBookingId)) {
      alert('Invalid user ID or booking ID');
      return;
    }

    // Send flat payload, service will handle nesting
    this.paymentService.create({ 
      userId: parsedUserId, 
      bookingId: parsedBookingId, 
      amount, 
      paymentMethod, 
      paymentDate, 
      status 
    }).subscribe({
      next: (payment) => {
        console.log('✅ Payment created successfully:', payment);
        alert('Payment created successfully!');
        this.newPayment = { 
          userId: 0, 
          bookingId: 0, 
          amount: 0, 
          paymentMethod: 'UPI', 
          paymentDate: '', 
          status: 'Success' 
        };
        this.loadPayments();
        this.loadBookings();
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('❌ Error creating payment:', error);
        // Show backend error message if available
        const backendMsg = error?.error?.message || error?.error || error.message || 'Unknown error';
        alert('Error creating payment: ' + backendMsg);
      }
    });
  }

  deletePayment(paymentId: number): void {
    if (!confirm('Delete this payment?')) return;
    this.paymentService.delete(paymentId).subscribe({
      next: () => {
        this.loadPayments();
        this.loadBookings();
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error deleting payment:', error);
        alert('Error deleting payment. Please try again.');
        this.cdr.detectChanges();
      }
    });
  }
}
