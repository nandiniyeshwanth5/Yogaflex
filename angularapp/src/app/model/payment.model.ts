export interface Payment {
  paymentId: number;
  user: { userId: number };
  booking: { bookingId: number };
  amount: number;
  paymentMethod: 'UPI' | 'Card' | 'Cash' | string;
  paymentDate: string; // ISO date-time
  status: 'Success' | 'Failed' | 'Refund' | string;
}


