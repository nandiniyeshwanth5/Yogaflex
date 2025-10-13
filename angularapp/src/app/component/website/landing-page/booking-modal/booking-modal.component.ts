import { Component, EventEmitter, Input, Output, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { YogaClass } from '../../../../model/yogaclass.model';
import { Schedule } from '../../../../model/schedule.model';
import { BookingService } from '../../../../service/booking.service';
import { UserService } from '../../../../service/user.service';
import { PaymentService } from '../../../../service/payment.service';
import { AuthService } from '../../../../service/auth.service';
// admin-only schedule creation; user modal does not import admin services

@Component({
  selector: 'app-booking-modal',
  standalone: true,  // ✅ must be standalone
  imports: [CommonModule, FormsModule],
  templateUrl: './booking-modal.component.html',
  styleUrls: ['./booking-modal.component.css']
})
export class BookingModalComponent implements OnInit {
  @Input() yogaClass!: YogaClass;
  @Input() schedules: Schedule[] = [];
  // No admin inputs in user modal
  @Output() close = new EventEmitter<void>();

  userName: string = '';
  email: string = '';
  selectedSchedule: Schedule | null = null;
  scheduleAvailability: Map<number, any> = new Map();
  
  // Payment fields
  paymentMethod: string = '';
  amount: number = 0;
  classFee: number = 0; // Will be set dynamically from yoga class price
  isProcessing: boolean = false;

  // No inline schedule creation here (admin-only)

  constructor(
    private bookingService: BookingService,
    private userService: UserService,
    private paymentService: PaymentService,
    private authService: AuthService,
    private router: Router,
    private http: HttpClient
  ) {
    // No default payment method - user must choose
    
    // Schedules are passed from parent component, no need to load from backend
    // this.loadSchedulesFromBackend();
  }

  ngOnInit() {
    // Check if user is authenticated
    if (!this.authService.isAuthenticated()) {
      console.log('User not authenticated, redirecting to login');
      this.closeModal();
      this.authService.requireAuth('/landing');
      return;
    }

    // Load user data if authenticated
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.userName = currentUser.name;
      this.email = currentUser.email;
      console.log('User authenticated:', currentUser.name);
    }

    // Set class fee based on user's membership type
    this.setClassFeeBasedOnMembership();
    
    // Check availability for schedules passed from parent
    if (this.schedules && this.schedules.length > 0) {
      console.log('Checking availability for', this.schedules.length, 'schedules');
      this.checkAllAvailability();
    }
  }

  // Check if form is valid
  isFormValid(): boolean {
    // For free classes, only schedule selection is required
    if (this.classFee === 0) {
      return !!this.selectedSchedule;
    }
    // For paid classes, both schedule and payment method are required
    return !!(this.selectedSchedule && this.paymentMethod);
  }

  // Get missing fields for user feedback
  getMissingFields(): string[] {
    const missing = [];
    if (!this.selectedSchedule) missing.push('Schedule');
    // Only require payment method for paid classes
    if (this.classFee > 0 && !this.paymentMethod) missing.push('Payment Method');
    return missing;
  }

  getAvailableSchedules(): Schedule[] {
    console.log('=== SCHEDULE DEBUG ===');
    console.log('All schedules:', this.schedules);
    console.log('Current yoga class ID:', this.yogaClass?.classId);
    
    const filtered = this.schedules.filter((schedule: any) => {
      const scheduleClassId = schedule?.yogaClass?.classId
        ?? schedule?.yogaClassId
        ?? schedule?.classId
        ?? schedule?.yogaClass?.id;
      console.log('Schedule class ID:', scheduleClassId, 'Match:', scheduleClassId === this.yogaClass.classId);
      return scheduleClassId === this.yogaClass.classId;
    });
    
    console.log('Filtered schedules:', filtered);
    
    // If no filtered schedules found, return ALL schedules as fallback
    if (filtered.length === 0 && this.schedules.length > 0) {
      console.log('No filtered schedules found, returning ALL schedules as fallback');
      return this.schedules;
    }
    
    return filtered;
  }

  selectSchedule(schedule: Schedule) {
    console.log('=== SCHEDULE CLICKED ===', schedule);
    
    // Check availability before allowing selection
    if (!this.isScheduleAvailable(schedule)) {
      alert('This class is fully booked. Please select another time slot.');
      return;
    }
    
    this.selectedSchedule = schedule;
    console.log('Selected schedule set to:', this.selectedSchedule);
    alert(`Schedule selected: ${schedule.date} at ${schedule.startTime}`); // Temporary alert to confirm clicks work
  }

  selectPaymentMethod(method: string) {
    console.log('=== PAYMENT METHOD CLICKED ===', method);
    this.paymentMethod = method;
    console.log('Payment method set to:', this.paymentMethod);
    alert(`Payment method selected: ${method}`); // Temporary alert to confirm clicks work
  }



  submitBooking() {
    // Check if user is authenticated
    if (!this.authService.isAuthenticated()) {
      alert('Please login to book a class!');
      this.closeModal();
      this.authService.requireAuth('/landing');
      return;
    }

    if (!this.selectedSchedule) {
      alert('Please select a schedule!');
      return;
    }

    // Only require payment method for paid classes
    if (this.classFee > 0 && !this.paymentMethod) {
      alert('Please select a payment method!');
      return;
    }

    // Get current authenticated user
    const currentUser = this.authService.getCurrentUser();
    if (!currentUser) {
      alert('User session expired. Please login again.');
      this.authService.logout();
      return;
    }

    // Use authenticated user for booking
    this.createBookingWithUser(currentUser);
  }

  private createBookingWithUser(user: any) {
    this.isProcessing = true;
    
    // Create booking - send full booking object structure as expected by service
    const bookingData = {
      bookingStatus: 'CONFIRMED',
      paymentStatus: 'PENDING',
      user: { userId: user.userId },
      schedule: { scheduleId: this.selectedSchedule!.scheduleId }
    };

    this.bookingService.create(user.userId, this.selectedSchedule!.scheduleId, bookingData).subscribe({
      next: (booking) => {
        console.log('Booking created successfully:', booking);
        
        // Create payment after successful booking
        this.createPayment(user.userId, booking.bookingId);
      },
      error: (error) => {
        console.error('Error creating booking:', error);
        this.isProcessing = false;
        
        // Handle specific error messages
        if (error.error && error.error.error) {
          // Handle backend error message
          alert(error.error.error);
        } else if (error.error && error.error.message) {
          alert(error.error.message);
        } else if (error.message && error.message.includes('already booked')) {
          alert('You have already booked this class. Please choose a different schedule.');
        } else {
          alert('Error creating booking. Please try again.');
        }
      }
    });
  }

  private createPayment(userId: number, bookingId: number) {
    // Skip payment creation for free classes
    if (this.classFee === 0) {
      console.log('Free class - skipping payment creation');
      this.handlePaymentSuccess(null, bookingId);
      return;
    }

    // Ensure we have a payment method
    const selectedMethod = this.paymentMethod || 'UPI';
    
    // Determine payment status based on payment method
    let paymentStatus = 'PENDING';
    if (selectedMethod === 'Cash') {
      paymentStatus = 'PENDING'; // Cash payments are pending until confirmed at studio
    } else if (selectedMethod === 'UPI' || selectedMethod === 'Card') {
      paymentStatus = 'SUCCESS'; // Simulate successful online payment
    }

    const paymentData = {
      userId: userId,
      bookingId: bookingId,
      amount: this.amount,
      paymentMethod: selectedMethod,
      paymentDate: new Date().toISOString(),
      status: paymentStatus // Dynamic payment status based on payment method
    };

    console.log('Creating new payment with data:', paymentData);

    this.paymentService.create(paymentData).subscribe({
      next: (payment) => {
        this.handlePaymentSuccess(payment, bookingId);
      },
      error: (error) => {
        console.error('Error creating payment:', error);
        this.isProcessing = false;
        alert(`Booking created successfully (ID: ${bookingId}) but payment failed.\n\nError: ${error.status} ${error.statusText}\n\nPlease contact support with Booking ID: ${bookingId}`);
        this.close.emit();
      }
    });
  }

  private handlePaymentSuccess(payment: any, bookingId: number) {
    console.log('Payment processed successfully:', payment);
    this.isProcessing = false;
    
    // Handle free classes (no payment required)
    if (payment === null) {
      alert(`🎉 Booking Confirmed!\n\n` +
            `Class: ${this.yogaClass.className}\n` +
            `Schedule: ${this.selectedSchedule!.date} at ${this.selectedSchedule!.startTime}\n` +
            `Trainer: ${this.selectedSchedule!.trainer.name}\n` +
            `Booking ID: ${bookingId}\n` +
            `Amount: ₹0 (Free Class)\n` +
            `Status: Confirmed`);
    } else {
      // Get payment method specific message
      let paymentInstructions = '';
      switch(this.paymentMethod) {
        case 'Cash':
          paymentInstructions = '\n💡 Please bring ₹' + this.amount + ' cash to the studio on class day.';
          break;
        case 'UPI':
          paymentInstructions = '\n💡 UPI payment will be processed at the studio.';
          break;
        case 'Card':
          paymentInstructions = '\n💡 Card payment will be processed at the studio.';
          break;
      }
      
      // Show success message with both booking and payment details
      alert(`🎉 Booking & Payment Successful!\n\n` +
            `Class: ${this.yogaClass.className}\n` +
            `Schedule: ${this.selectedSchedule!.date} at ${this.selectedSchedule!.startTime}\n` +
            `Trainer: ${this.selectedSchedule!.trainer.name}\n` +
            `Booking ID: ${bookingId}\n` +
            `Payment ID: ${payment.paymentId}\n` +
            `Amount: ₹${this.amount}\n` +
            `Payment Method: ${this.paymentMethod}${paymentInstructions}\n` +
            `Status: ${payment.status}`);
    }
    
    this.close.emit();
  }



  // Schedule creation is managed in admin panel, not user modal


  // Check if schedule is available
  isScheduleAvailable(schedule: Schedule): boolean {
    const availability = this.scheduleAvailability.get(schedule.scheduleId);
    // If availability hasn't been checked yet, assume it's available
    if (!availability) {
      console.log('No availability data for schedule', schedule.scheduleId, '- assuming available');
      return true;
    }
    console.log('Schedule availability check:', schedule.scheduleId, availability);
    return availability.available;
  }

  // Get available spots for a schedule
  getAvailableSpots(schedule: Schedule): number {
    const availability = this.scheduleAvailability.get(schedule.scheduleId);
    // If availability hasn't been checked yet, assume some spots are available
    if (!availability) {
      console.log('No availability data for schedule', schedule.scheduleId, '- assuming spots available');
      return 5; // Default to 5 spots available
    }
    return availability.spotsLeft;
  }

  // Get background color for schedule item
  getScheduleBackground(schedule: Schedule): string {
    if (!this.isScheduleAvailable(schedule)) {
      return 'rgba(255, 107, 107, 0.1)'; // Red tint for unavailable
    }
    if (this.selectedSchedule === schedule) {
      return 'rgba(0,198,255,0.3)'; // Blue for selected
    }
    return 'rgba(255,255,255,0.05)'; // Default
  }

  // Get border color for schedule item
  getScheduleBorderColor(schedule: Schedule): string {
    if (!this.isScheduleAvailable(schedule)) {
      return '#ff6b6b'; // Red border for unavailable
    }
    if (this.selectedSchedule === schedule) {
      return '#00c6ff'; // Blue border for selected
    }
    return 'rgba(255,255,255,0.2)'; // Default
  }

  // Get text color for schedule item
  getScheduleTextColor(schedule: Schedule): string {
    if (!this.isScheduleAvailable(schedule)) {
      return '#ff6b6b'; // Red text for unavailable
    }
    return '#00c6ff'; // Blue text for available
  }

  // Check availability for all schedules
  checkAllAvailability(): void {
    this.getAvailableSchedules().forEach(schedule => {
      this.http.get(`/api/bookings/availability/${schedule.scheduleId}`)
        .subscribe({
          next: (response: any) => {
            this.scheduleAvailability.set(schedule.scheduleId, response);
          },
          error: (error) => {
            console.error('Error checking availability:', error);
            // Default to unavailable if error
            this.scheduleAvailability.set(schedule.scheduleId, { available: false, spotsLeft: 0 });
          }
        });
    });
  }

  // Load schedules from backend
  loadSchedulesFromBackend(): void {
    console.log('Loading schedules from backend...');
    this.http.get<Schedule[]>('/api/schedules').subscribe({
      next: (schedules) => {
        console.log('Schedules loaded from backend:', schedules);
        this.schedules = schedules;
        // Check availability for all loaded schedules
        this.checkAllAvailability();
      },
      error: (error) => {
        console.error('Error loading schedules from backend:', error);
        console.error('Error details:', error);
        // Keep existing schedules if any
        if (this.schedules.length === 0) {
          console.log('No schedules available, keeping empty array');
        }
      }
    });
  }

  // Test method to manually select first schedule
  testScheduleSelection(): void {
    if (this.schedules.length > 0) {
      console.log('Testing schedule selection with first schedule:', this.schedules[0]);
      this.selectSchedule(this.schedules[0]);
      alert('Test schedule selected: ' + this.schedules[0].date + ' at ' + this.schedules[0].startTime);
    } else {
      console.log('No schedules available for testing');
      alert('No schedules available for testing. Loading from backend...');
      this.loadSchedulesFromBackend();
    }
  }

  closeModal(): void {
    this.close.emit();
  }

  private setClassFeeBasedOnMembership(): void {
    const currentUser = this.authService.getCurrentUser();
    const basePrice = this.yogaClass?.price || 500; // Default to 500 if price is not set
    
    if (currentUser) {
      switch (currentUser.membershipType) {
        case 'Free':
          this.classFee = 0; // Free members pay nothing
          break;
        case 'Monthly':
          this.classFee = Math.round(basePrice * 0.8); // 20% discount for monthly members
          break;
        case 'Yearly':
          this.classFee = Math.round(basePrice * 0.6); // 40% discount for yearly members
          break;
        default:
          this.classFee = basePrice; // Full price for unknown membership types
      }
    } else {
      this.classFee = basePrice; // Full price if user not authenticated
    }
    
    this.amount = this.classFee;
    console.log(`Class fee set to: ₹${this.classFee} for membership: ${currentUser?.membershipType || 'Unknown'}`);
  }
}
