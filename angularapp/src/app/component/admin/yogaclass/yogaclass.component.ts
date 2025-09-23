import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

// Define a simple interface for YogaClass
export interface YogaClass {
  name: string;
  description: string;
  duration: number; // in minutes
}

@Component({
  selector: 'app-yogaclass',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './yogaclass.component.html',
  styleUrls: ['./yogaclass.component.css']
})
export class YogaclassComponent {

  yogaClasses: YogaClass[] = [
    { name: 'Morning Yoga', description: 'Start your day with energy', duration: 60 },
    { name: 'Power Yoga', description: 'Intense workout', duration: 45 },
    { name: 'Meditation', description: 'Relax your mind', duration: 30 }
  ];

  showModal = false;
  newYogaClass: YogaClass = { name: '', description: '', duration: 0 };

  openModal() {
    this.showModal = true;
    this.newYogaClass = { name: '', description: '', duration: 0 };
  }

  closeModal() {
    this.showModal = false;
  }

  addYogaClass() {
    if (!this.newYogaClass.name || !this.newYogaClass.description || this.newYogaClass.duration <= 0) {
      alert('Please fill all fields with valid values.');
      return;
    }
    this.yogaClasses.push({ ...this.newYogaClass });
    this.closeModal();
  }

  deleteYogaClass(index: number) {
    if (confirm(`Are you sure you want to delete "${this.yogaClasses[index].name}"?`)) {
      this.yogaClasses.splice(index, 1);
    }
  }
}
