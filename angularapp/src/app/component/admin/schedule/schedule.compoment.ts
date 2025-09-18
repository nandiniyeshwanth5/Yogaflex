import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Schedule {
  time: string;
  trainer: string;
  classType: string;
  seats: number;
}

@Component({
  selector: 'app-schedule',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './schedule.component.html',
  styleUrls: ['./schedule.component.css']
})
export class ScheduleComponent {
  schedules: Schedule[] = [];
  showModal = false;

  newSchedule: Schedule = { time: '', trainer: '', classType: '', seats: 0 };

  constructor() {
    // Load schedules from localStorage
    const data = localStorage.getItem('schedules');
    if (data) {
      this.schedules = JSON.parse(data);
    }
  }

  openModal() {
    this.newSchedule = { time: '', trainer: '', classType: '', seats: 0 };
    this.showModal = true;
  }

  closeModal() {
    this.showModal = false;
  }

  addSchedule() {
    if (!this.newSchedule.time || !this.newSchedule.trainer || !this.newSchedule.classType || this.newSchedule.seats <= 0) {
      alert('Please fill all fields correctly.');
      return;
    }

    this.schedules.push({ ...this.newSchedule });
    localStorage.setItem('schedules', JSON.stringify(this.schedules));
    this.closeModal();
  }

  deleteSchedule(index: number) {
    if (confirm('Are you sure you want to delete this schedule?')) {
      this.schedules.splice(index, 1);
      localStorage.setItem('schedules', JSON.stringify(this.schedules));
    }
  }
}
