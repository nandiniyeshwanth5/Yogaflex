import { Component, OnInit } from '@angular/core';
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

  constructor(private trainerService: TrainerService) {}

  ngOnInit(): void {
    this.loadTrainers();
  }

  loadTrainers(): void {
    console.log('Loading trainers...');
    this.trainerService.getAll().subscribe({
      next: (trainers) => {
        console.log('✅ Trainers loaded successfully:', trainers);
        this.trainers = trainers;
      },
      error: (error) => {
        console.error('❌ Error loading trainers:', error);
        console.error('Error status:', error.status);
        console.error('Error message:', error.message);
      }
    });
  }

  // Add new trainer via backend
  addTrainer(): void {
    console.log('=== ADD TRAINER DEBUG ===');
    console.log('addTrainer() called with:', this.newTrainer);
    
    const { name, specialization, experienceYears, email, phone } = this.newTrainer;
    if (!name || !specialization || !email || !phone || experienceYears === null || experienceYears === undefined) {
      alert('Please fill all fields!');
      console.log('Validation failed - missing fields');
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
      },
      error: (error) => {
        console.error('❌ Error creating trainer:', error);
        console.error('Error status:', error.status);
        console.error('Error message:', error.message);
        alert('Error creating trainer: ' + (error.message || 'Unknown error'));
      }
    });
  }

  // Delete a trainer via backend
  deleteTrainer(trainerId: number): void {
    this.trainerService.delete(trainerId).subscribe(() => this.loadTrainers());
  }
}
