import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // <-- import this

interface Payment {
  id: string;
  userName: string;
  amount: number;
  date: string;
  status: string;
}

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule], // <-- add CommonModule here
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css'],
})
export class PaymentComponent {
  payments: Payment[] = [
    { id: 'P001', userName: 'Rohit Sharma', amount: 1200, date: '2025-09-01', status: 'Completed' },
    { id: 'P002', userName: 'Ananya Singh', amount: 800, date: '2025-09-02', status: 'Pending' },
    { id: 'P003', userName: 'Vikram Mehta', amount: 1500, date: '2025-09-03', status: 'Completed' },
    { id: 'P004', userName: 'Sneha Rao', amount: 700, date: '2025-09-04', status: 'Failed' },
    { id: 'P005', userName: 'Arjun Verma', amount: 1200, date: '2025-09-05', status: 'Completed' },
  ];

  markCompleted(payment: Payment) {
    payment.status = 'Completed';
  }

  refundPayment(payment: Payment) {
    if (confirm(`Are you sure you want to refund payment ${payment.id}?`)) {
      payment.status = 'Refunded';
      alert(`Payment ${payment.id} has been refunded.`);
    }
  }

  viewDetails(payment: Payment) {
    alert(`Payment Details:\nID: ${payment.id}\nUser: ${payment.userName}\nAmount: ₹${payment.amount}\nDate: ${payment.date}\nStatus: ${payment.status}`);
  }
}
