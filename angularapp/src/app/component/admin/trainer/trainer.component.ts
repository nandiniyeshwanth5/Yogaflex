import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-trainer',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './trainer.component.html',
  styleUrls: ['./trainer.component.css']
})
export class TrainerComponent {
  // Form model
  newTrainer = {
    name: '',
    specialty: '',
    experience: ''
  };

  // Trainers list
  trainers: { name: string; specialty: string; experience: string }[] = [];

  // Add new trainer
  addTrainer() {
    if (!this.newTrainer.name || !this.newTrainer.specialty || !this.newTrainer.experience) {
      alert('Please fill all fields!');
      return;
    }

    this.trainers.push({ ...this.newTrainer });
    this.newTrainer = { name: '', specialty: '', experience: '' }; // Reset form
  }

  // Delete a trainer
  deleteTrainer(index: number) {
    this.trainers.splice(index, 1);
  }
}
