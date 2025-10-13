import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { TrainerService } from '../../../service/trainer.service';
import { Trainer } from '../../../model/trainer.model';

@Component({
  selector: 'app-trainer',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './trainer.component.html',
  styleUrls: ['./trainer.component.css']
})
export class TrainerComponent implements OnInit {
  // Form model aligned to backend
  newTrainer: Omit<Trainer, 'trainerId'> = {
    name: '',
    specialization: '',
    experienceYears: 0,
    email: '',
    phone: ''
  };

  // Trainers list from backend
  trainers: Trainer[] = [];

  constructor(
    private trainerService: TrainerService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadTrainers();
  }

  loadTrainers(): void {
    console.log('Loading trainers...');
    this.trainerService.getAll().subscribe({
      next: (trainers) => {
        console.log('✅ Trainers loaded successfully:', trainers);
        this.trainers = trainers;
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('❌ Error loading trainers:', error);
        console.error('Error status:', error.status);
        console.error('Error message:', error.message);
        this.cdr.detectChanges();
      }
    });
  }

  // Add new trainer via backend
  addTrainer(): void {
    console.log('=== ADD TRAINER DEBUG ===');
    console.log('addTrainer() called with:', this.newTrainer);
    
    const { name, specialization, experienceYears, email, phone } = this.newTrainer;
    
    // Basic field validation
    if (!name || !specialization || !email || !phone || experienceYears === null || experienceYears === undefined) {
      alert('Please fill all fields!');
      console.log('Validation failed - missing fields');
      return;
    }

    // Phone number validation
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(phone)) {
      alert('❌ Invalid Phone Number!\n\nPlease enter a valid 10-digit phone number.\nExample: 9876543210');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('❌ Invalid Email!\n\nPlease enter a valid email address.\nExample: trainer@example.com');
      return;
    }

    // Experience validation
    if (experienceYears < 0 || experienceYears > 50) {
      alert('❌ Invalid Experience!\n\nPlease enter a valid experience (0-50 years).');
      return;
    }

    // Ensure number
    this.newTrainer.experienceYears = Number(experienceYears);
    console.log('Creating trainer with data:', this.newTrainer);

    this.trainerService.create(this.newTrainer).subscribe({
      next: (trainer) => {
        console.log('✅ Trainer created successfully:', trainer);
        alert('Trainer created successfully!');
        this.newTrainer = { name: '', specialization: '', experienceYears: 0, email: '', phone: '' };
        this.loadTrainers();
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('❌ Error creating trainer:', error);
        console.error('Error status:', error.status);
        console.error('Error message:', error.message);
        alert('Error creating trainer: ' + (error.message || 'Unknown error'));
        this.cdr.detectChanges();
      }
    });
  }

  // Delete a trainer via backend
  deleteTrainer(trainerId: number): void {
    this.trainerService.delete(trainerId).subscribe({
      next: () => {
        this.loadTrainers();
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('❌ Error deleting trainer:', error);
        alert('Error deleting trainer. Please try again.');
        this.cdr.detectChanges();
      }
    });
  }
}
