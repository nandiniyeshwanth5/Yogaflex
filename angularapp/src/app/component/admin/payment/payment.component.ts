import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PaymentService } from '../../../service/payment.service';
import { Payment } from '../../../model/payment.model';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css'],
})
export class PaymentComponent implements OnInit {
  payments: Payment[] = [];

  // Form model aligned to backend service DTO
  newPayment = {
    userId: null as number | null,
    bookingId: null as number | null,
    amount: 0,
    paymentMethod: 'UPI',
    paymentDate: '',
    status: 'Success'
  };

  constructor(private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.loadPayments();
  }

  loadPayments(): void {
    console.log('Loading payments...');
    this.paymentService.getAll().subscribe({
      next: (payments) => {
        console.log('✅ Payments loaded successfully:', payments);
        this.payments = payments;
      },
      error: (error) => {
        console.error('❌ Error loading payments:', error);
        console.error('Error status:', error.status);
        console.error('Error message:', error.message);
      }
    });
  }

  createPayment(): void {
    const { userId, bookingId, amount, paymentMethod, paymentDate, status } = this.newPayment;
    if (!userId || !bookingId || !amount || !paymentMethod || !paymentDate || !status) {
      alert('Please fill all fields');
      return;
    }
    
    this.paymentService.create({ userId, bookingId, amount, paymentMethod, paymentDate, status }).subscribe({
      next: (payment) => {
        console.log('✅ Payment created successfully:', payment);
        alert('Payment created successfully!');
        this.newPayment = { userId: null, bookingId: null, amount: 0, paymentMethod: 'UPI', paymentDate: '', status: 'Success' };
        this.loadPayments();
      },
      error: (error) => {
        console.error('❌ Error creating payment:', error);
        alert('Error creating payment: ' + (error.message || 'Unknown error'));
      }
    });
  }

  deletePayment(paymentId: number): void {
    if (!confirm('Delete this payment?')) return;
    this.paymentService.delete(paymentId).subscribe(() => this.loadPayments());
  }
}
