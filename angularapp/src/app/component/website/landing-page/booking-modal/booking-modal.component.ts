import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { YogaClass } from '../../../../model/yogaclass.model';
import { Schedule } from '../../../../model/schedule.model';
import { BookingService } from '../../../../service/booking.service';
import { UserService } from '../../../../service/user.service';

@Component({
  selector: 'app-booking-modal',
  standalone: true,  // ✅ must be standalone
  imports: [CommonModule, FormsModule],
  templateUrl: './booking-modal.component.html',
  styleUrls: ['./booking-modal.component.css']
})
export class BookingModalComponent {
  @Input() yogaClass!: YogaClass;
  @Input() schedules: Schedule[] = [];
  @Output() close = new EventEmitter<void>();

  userName: string = '';
  email: string = '';
  phone: string = '';
  selectedSchedule: Schedule | null = null;

  constructor(
    private bookingService: BookingService,
    private userService: UserService
  ) {}

  getAvailableSchedules(): Schedule[] {
    return this.schedules.filter(schedule => 
      schedule.yogaClass.classId === this.yogaClass.classId
    );
  }

  selectSchedule(schedule: Schedule) {
    this.selectedSchedule = schedule;
  }

  submitBooking() {
    if (!this.userName || !this.email || !this.phone || !this.selectedSchedule) {
      alert('Please fill all fields and select a schedule!');
      return;
    }

    // First create or find user
    const userData = {
      name: this.userName,
      email: this.email,
      phone: this.phone,
      membershipType: 'Free',
      password: 'temp123' // In real app, you'd handle this properly
    };

    this.userService.create(userData).subscribe({
      next: (user) => {
        // Create booking - the service expects the full booking object
        const bookingData = {
          bookingStatus: 'CONFIRMED',
          user: { userId: user.userId },
          schedule: { scheduleId: this.selectedSchedule!.scheduleId }
        };

        this.bookingService.create(user.userId, this.selectedSchedule!.scheduleId, bookingData).subscribe({
          next: (booking) => {
            alert(`Booking confirmed!\nClass: ${this.yogaClass.className}\nSchedule: ${this.selectedSchedule!.date} at ${this.selectedSchedule!.startTime}\nBooking ID: ${booking.bookingId}`);
            this.close.emit();
          },
          error: (error) => {
            console.error('Error creating booking:', error);
            alert('Error creating booking. Please try again.');
          }
        });
      },
      error: (error) => {
        console.error('Error creating user:', error);
        alert('Error creating user. Please try again.');
      }
    });
  }
}
