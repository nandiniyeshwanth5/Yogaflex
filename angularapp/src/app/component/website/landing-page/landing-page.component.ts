import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookingModalComponent } from './booking-modal/booking-modal.component';
import { YogaClassService } from '../../../service/yogaclass.service';
import { TrainerService } from '../../../service/trainer.service';
import { ScheduleService } from '../../../service/schedule.service';
import { YogaClass } from '../../../model/yogaclass.model';
import { Trainer } from '../../../model/trainer.model';
import { Schedule } from '../../../model/schedule.model';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, BookingModalComponent],
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css']
})
export class LandingPageComponent implements OnInit {
  title: string = 'Your Yoga Journey Starts Here';
  subtitle: string = 'Explore yoga classes, meditation, and personalized training. Choose your module below to begin.';
  
  // Backend data
  yogaClasses: YogaClass[] = [];
  trainers: Trainer[] = [];
  schedules: Schedule[] = [];
  
  showBookingModal: boolean = false;
  selectedClass: YogaClass | null = null;

  constructor(
    private yogaClassService: YogaClassService,
    private trainerService: TrainerService,
    private scheduleService: ScheduleService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadData();
    // Debug: Check data after a short delay
    setTimeout(() => {
      console.log('After loadData - yogaClasses:', this.yogaClasses);
      console.log('After loadData - trainers:', this.trainers);
      console.log('After loadData - schedules:', this.schedules);
    }, 1000);
  }

  loadData(): void {
    console.log('Starting to load data...');
    console.log('API Base URL:', 'http://localhost:8080/api');
    
    // Load yoga classes
    this.yogaClassService.getAll().subscribe({
      next: (classes) => {
        this.yogaClasses = classes;
        console.log('Landing page - Yoga classes loaded:', classes);
        console.log('yogaClasses array length:', this.yogaClasses.length);
        console.log('First yoga class:', this.yogaClasses[0]);
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading yoga classes in landing page:', error);
        console.error('Error details:', error.error);
        console.error('Error status:', error.status);
        console.error('Error message:', error.message);
      }
    });

    // Load trainers
    this.trainerService.getAll().subscribe({
      next: (trainers) => {
        this.trainers = trainers;
        console.log('Landing page - Trainers loaded:', trainers);
        console.log('trainers array length:', this.trainers.length);
        console.log('First trainer:', this.trainers[0]);
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error loading trainers in landing page:', error);
        console.error('Trainer error details:', error.error);
        console.error('Trainer error status:', error.status);
        console.error('Trainer error message:', error.message);
      }
    });

    // Load schedules
    this.scheduleService.getAll().subscribe({
      next: (schedules) => {
        this.schedules = schedules;
        console.log('Landing page - Schedules loaded:', schedules);
      },
      error: (error) => {
        console.error('Error loading schedules in landing page:', error);
      }
    });
  }

  openBookingModal(yogaClass: YogaClass) {
    this.selectedClass = yogaClass;
    this.showBookingModal = true;
  }

  closeBookingModal() {
    this.showBookingModal = false;
    this.selectedClass = null;
  }

  // ✅ Moved FAQ data INSIDE the class
  faqs = [
    {
      question: "How do I book a class?",
      answer: "Browse modules, pick a slot, and confirm your booking in real time.",
      open: false
    },
    
    {
      question: "Do I need prior yoga experience?",
      answer: "No, we have beginner-friendly as well as advanced classes.",
      open: false
    },
    {
      question: "Are offline sessions available?",
      answer: "Yes, our Standard and Premium plans include offline classes at studios.",
      open: false
    }
  ];

  toggleFAQ(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }
}
