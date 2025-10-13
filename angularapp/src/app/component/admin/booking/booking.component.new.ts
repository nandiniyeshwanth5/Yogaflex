import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BookingService } from '../../../service/booking.service';
import { UserService } from '../../../service/user.service';
import { ScheduleService } from '../../../service/schedule.service';
import { YogaClassService } from '../../../service/yogaclass.service';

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
    private yogaClassService: YogaClassService
  ) {}

  ngOnInit() {
    console.log('BookingComponent initialized');
    this.loadUsers();
    this.loadClasses();
    this.loadSchedules();
    this.loadBookings();
  }

  loadUsers() {
    console.log('Loading users...');
    this.loading.users = true;
    this.error.users = '';
    
    this.userService.getAll().subscribe({
      next: (users) => {
        console.log('Users loaded successfully:', users);
        this.users = users;
        this.loading.users = false;
      },
      error: (err) => {
        console.error('Error loading users:', err);
        this.error.users = err.error?.message || 'Failed to load users';
        this.loading.users = false;
      }
    });
  }

  loadSchedules() {
    console.log('Loading schedules...');
    this.loading.schedules = true;
    this.error.schedules = '';

    this.scheduleService.getAll().subscribe({
      next: (schedules) => {
        console.log('Schedules loaded successfully:', schedules);
        this.schedules = schedules;
        this.loading.schedules = false;
      },
      error: (err) => {
        console.error('Error loading schedules:', err);
        this.error.schedules = err.error?.message || 'Failed to load schedules';
        this.loading.schedules = false;
      }
    });
  }

  loadClasses() {
    this.yogaClassService.getAll().subscribe({
      next: (classes) => this.classes = classes,
      error: (err) => console.error('Error loading classes:', err)
    });
  }

  addSchedulesForMissingClasses() {
    if (!this.classes.length) {
      alert('No classes found.');
      return;
    }
    const classIdHasSchedule = new Set(this.schedules.map((s: any) => s.yogaClass?.classId ?? s.classId));
    const missing = this.classes.filter((c: any) => !classIdHasSchedule.has(c.classId));
    if (!missing.length) {
      alert('All classes already have schedules.');
      return;
    }
    const trainerIds = Array.from(new Set(this.schedules.map((s: any) => s.trainer?.trainerId).filter(Boolean)));
    const fallbackTrainerId = trainerIds[0];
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
      } as any;
      this.scheduleService.create(payload).subscribe({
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

  loadBookings() {
    console.log('Loading bookings...');
    this.loading.bookings = true;
    this.error.bookings = '';

    this.bookingService.getAll().subscribe({
      next: (bookings) => {
        console.log('Bookings loaded successfully:', bookings);
        this.bookings = bookings;
        this.loading.bookings = false;
      },
      error: (err) => {
        console.error('Error loading bookings:', err);
        this.error.bookings = err.error?.message || 'Failed to load bookings';
        this.loading.bookings = false;
      }
    });
  }

  createBooking() {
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