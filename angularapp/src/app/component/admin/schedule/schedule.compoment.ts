import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ScheduleService } from '../../../service/schedule.service';
import { TrainerService } from '../../../service/trainer.service';
import { YogaClassService } from '../../../service/yogaclass.service';
import { Schedule } from '../../../model/schedule.model';
import { Trainer } from '../../../model/trainer.model';
import { YogaClass } from '../../../model/yogaclass.model';

@Component({
  selector: 'app-schedule',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './schedule.component.html',
  styleUrls: ['./schedule.component.css']
})
export class ScheduleComponent implements OnInit {
  schedules: Schedule[] = [];
  trainers: Trainer[] = [];
  classes: YogaClass[] = [];
  showModal = false;

  // Form model aligned to backend service
  newSchedule: { classId: number | null; trainerId: number | null; date: string; startTime: string; endTime: string } = {
    classId: null,
    trainerId: null,
    date: '',
    startTime: '',
    endTime: ''
  };

  constructor(
    private scheduleService: ScheduleService,
    private trainerService: TrainerService,
    private yogaClassService: YogaClassService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.scheduleService.getAll().subscribe({
      next: (s) => {
        this.schedules = s;
        this.cdr.detectChanges(); // Force change detection
      }
    });
    this.trainerService.getAll().subscribe({
      next: (t) => {
        this.trainers = t;
        this.cdr.detectChanges(); // Force change detection
      }
    });
    this.yogaClassService.getAll().subscribe({
      next: (c) => {
        this.classes = c;
        this.cdr.detectChanges(); // Force change detection
      }
    });
  }

  openModal(): void {
    this.newSchedule = { classId: null, trainerId: null, date: '', startTime: '', endTime: '' };
    this.showModal = true;
    // Scroll to top of page when modal opens
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  closeModal(): void { this.showModal = false; }

  addSchedule(): void {
    const { classId, trainerId, date, startTime, endTime } = this.newSchedule;
    if (!classId || !trainerId || !date || !startTime || !endTime) {
      alert('Please fill all fields correctly.');
      return;
    }

    this.scheduleService.create({
      yogaClassId: classId,
      trainerId: trainerId,
      date,
      startTime,
      endTime
    }).subscribe({
      next: (schedule) => {
        console.log('✅ Schedule created successfully:', schedule);
        alert('Schedule created successfully!');
        this.closeModal();
        this.loadData();
      },
      error: (error) => {
        console.error('❌ Error creating schedule:', error);
        alert('Error creating schedule: ' + (error.message || 'Unknown error'));
      }
    });
  }

  deleteSchedule(scheduleId: number): void {
    if (!confirm('Are you sure you want to delete this schedule?')) return;
    this.scheduleService.delete(scheduleId).subscribe({
      next: () => {
        this.loadData();
        alert('Schedule deleted successfully!');
      },
      error: (error) => {
        console.error('Error deleting schedule:', error);
        alert('Error deleting schedule: ' + (error.message || 'Unknown error'));
      }
    });
  }

  // Template helpers to avoid strict typing issues when backend returns partial nested objects
  getTrainerName(s: Schedule): string {
    const trainer: any = s.trainer;
    return trainer && (trainer.name ?? '') || '';
  }

  getClassName(s: Schedule): string {
    const yogaClass: any = s.yogaClass;
    return yogaClass && (yogaClass.className ?? '') || '';
  }
}
