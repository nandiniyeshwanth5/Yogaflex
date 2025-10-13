export interface Booking {
  bookingId: number;
  bookingStatus: string; // e.g. CONFIRMED, CANCELLED
  paymentStatus: string; // PENDING, SUCCESS, FAILED
  user: {
    userId: number;
    name?: string;
    email?: string;
  };
  schedule: {
    scheduleId: number;
    date?: string;
    startTime?: string;
    endTime?: string;
    trainer?: {
      name?: string;
    };
    yogaClass?: {
      className?: string;
      duration?: number;
    };
  };
}


