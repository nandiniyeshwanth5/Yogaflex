export interface Booking {
  bookingId: number;
  bookingStatus: string; // e.g. CONFIRMED, CANCELLED
  user: { userId: number };
  schedule: { scheduleId: number };
}


