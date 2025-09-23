export interface Payment {
  paymentId: number;
  userId: number;
  bookingId: number;
  amount: number;
  paymentMethod: 'UPI' | 'Card' | 'Cash' | string;
  paymentDate: string; // ISO date-time
  status: 'Success' | 'Failed' | 'Refund' | string;
}


