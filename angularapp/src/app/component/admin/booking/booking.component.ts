import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BookingService } from '../../../service/booking.service';
import { UserService } from '../../../service/user.service';
import { ScheduleService } from '../../../service/schedule.service';
import { YogaClassService } from '../../../service/yogaclass.service';
import { TrainerService } from '../../../service/trainer.service';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule]
})
export class BookingComponent implements OnInit {
  users: any[] = [];
  schedules: any[] = [];
  bookings: any[] = [];
  classes: any[] = [];
  trainers: any[] = [];
  
  loading = {
    users: false,
    schedules: false,
    bookings: false
  };
  
  error = {
    users: '',
    schedules: '',
    bookings: ''
  };

  newBooking = {
    userId: '',
    scheduleId: '',
    bookingStatus: 'CONFIRMED',
    paymentStatus: null
  };

  constructor(
    private bookingService: BookingService,
    private userService: UserService,
    private scheduleService: ScheduleService,
    private yogaClassService: YogaClassService,
    private trainerService: TrainerService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadUsers();
    this.loadClasses();
    this.loadTrainers();
    this.loadSchedules();
    this.loadBookings();
  }

  loadUsers(): void {
    this.loading.users = true;
    this.error.users = '';
    
    this.userService.getAll().subscribe({
      next: (users) => {
        this.users = users;
        this.loading.users = false;
      },
      error: (err) => {
        console.error('Error loading users:', err);
        this.error.users = err.message || 'Error loading users';
        this.loading.users = false;
      }
    });
  }

  loadSchedules(): void {
    this.loading.schedules = true;
    this.error.schedules = '';

    this.scheduleService.getAll().subscribe({
      next: (schedules) => {
        this.schedules = schedules;
        this.loading.schedules = false;
      },
      error: (err) => {
        console.error('Error loading schedules:', err);
        this.error.schedules = err.message || 'Error loading schedules';
        this.loading.schedules = false;
      }
    });
  }

  loadClasses(): void {
    this.yogaClassService.getAll().subscribe({
      next: (classes) => this.classes = classes,
      error: (err) => console.error('Error loading classes:', err)
    });
  }

  loadTrainers(): void {
    this.trainerService.getAll().subscribe({
      next: (trainers) => this.trainers = trainers,
      error: (err) => console.error('Error loading trainers:', err)
    });
  }

  addSchedulesForMissingClasses(): void {
    if (!this.classes.length) {
      alert('No classes found.');
      return;
    }
    // Compute classes with no schedules
    const classIdHasSchedule = new Set(this.schedules.map((s: any) => s.yogaClass?.classId ?? s.classId));
    const missing = this.classes.filter((c: any) => !classIdHasSchedule.has(c.classId));
    if (!missing.length) {
      alert('All classes already have schedules.');
      return;
    }
    // Pick a trainer from admin list (fallback to first trainer)
    const fallbackTrainerId = this.trainers?.[0]?.trainerId
      ?? this.schedules.find((s: any) => s.trainer?.trainerId)?.trainer?.trainerId;
    if (!fallbackTrainerId) {
      alert('No trainer found from schedules. Please create at least one schedule manually first.');
      return;
    }
    const today = new Date();
    let createdCount = 0;
    missing.forEach((c: any, idx: number) => {
      const date = new Date(today);
      date.setDate(today.getDate() + (idx + 1));
      const payload = {
        yogaClassId: c.classId,
        trainerId: fallbackTrainerId,
        date: date.toISOString().slice(0,10),
        startTime: '07:00',
        endTime: '08:00'
      };
      this.scheduleService.create(payload as any).subscribe({
        next: (created) => {
          this.schedules = [...this.schedules, created];
          createdCount++;
          if (createdCount === missing.length) {
            alert(`Created ${createdCount} schedule(s) for missing classes.`);
          }
        },
        error: (err) => console.error('Error creating schedule for class', c.classId, err)
      });
    });
  }

  loadBookings(): void {
    this.loading.bookings = true;
    this.error.bookings = '';

    this.bookingService.getAll().subscribe({
      next: (bookings) => {
        this.bookings = bookings || [];
        this.loading.bookings = false;
        
        
        // Force change detection to update the UI
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading bookings:', err);
        this.error.bookings = err.message || 'Error loading bookings';
        this.loading.bookings = false;
      }
    });
  }

  createBooking(): void {
    if (!this.newBooking.userId || !this.newBooking.scheduleId) {
      alert('Please select both user and schedule!');
      return;
    }

    const userId = parseInt(this.newBooking.userId);
    const scheduleId = parseInt(this.newBooking.scheduleId);

    console.log('Creating booking with data:', { userId, scheduleId });

    const bookingData = {
      bookingStatus: 'CONFIRMED',
      paymentStatus: 'PENDING',
      user: { userId },
      schedule: { scheduleId }
    };

    this.bookingService.create(userId, scheduleId, bookingData).subscribe({
      next: (booking) => {
        console.log('Booking created successfully:', booking);
        alert('Booking created successfully!');
        this.loadBookings();
        // Reset form
        this.newBooking = {
          userId: '',
          scheduleId: '',
          bookingStatus: 'CONFIRMED',
          paymentStatus: null
        };
      },
      error: (err) => {
        console.error('Error creating booking:', err);
        alert('Error creating booking: ' + (err.error?.message || 'An unknown error occurred'));
      }
    });
  }
}
