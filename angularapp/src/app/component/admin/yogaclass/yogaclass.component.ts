import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { YogaClassService } from '../../../service/yogaclass.service';
import { YogaClass } from '../../../model/yogaclass.model';

@Component({
  selector: 'app-yogaclass',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './yogaclass.component.html',
  styleUrls: ['./yogaclass.component.css']
})
export class YogaclassComponent implements OnInit {
  yogaClasses: YogaClass[] = [];
  showModal = false;
  newYogaClass: Omit<YogaClass, 'classId'> = {
    className: '',
    description: '',
    duration: 0,
    capacity: 0
  };

  constructor(private yogaClassService: YogaClassService) {}

  ngOnInit(): void {
    this.loadYogaClasses();
  }

  loadYogaClasses(): void {
    this.yogaClassService.getAll().subscribe({
      next: (classes) => {
        this.yogaClasses = classes;
        console.log('Yoga classes loaded:', classes);
      },
      error: (error) => {
        console.error('Error loading yoga classes:', error);
        // Don't show alert for loading errors, just log them
      }
    });
  }

  openModal() {
    this.showModal = true;
    this.newYogaClass = {
      className: '',
      description: '',
      duration: 0,
      capacity: 0
    };
  }

  closeModal() {
    this.showModal = false;
  }

  addYogaClass() {
    if (!this.newYogaClass.className || !this.newYogaClass.description || this.newYogaClass.duration <= 0 || this.newYogaClass.capacity <= 0) {
      alert('Please fill all fields with valid values.');
      return;
    }

    this.yogaClassService.create(this.newYogaClass).subscribe({
      next: (yogaClass) => {
        console.log('Yoga class created:', yogaClass);
        this.loadYogaClasses();
        this.closeModal();
        alert('Yoga class added successfully!');
      },
      error: (error) => {
        console.error('Error creating yoga class:', error);
        alert('Error creating yoga class. Please try again.');
      }
    });
  }

  deleteYogaClass(classId: number) {
    if (confirm('Are you sure you want to delete this yoga class?')) {
      this.yogaClassService.delete(classId).subscribe({
        next: () => {
          this.loadYogaClasses();
          alert('Yoga class deleted successfully!');
        },
        error: (error) => {
          console.error('Error deleting yoga class:', error);
          alert('Error deleting yoga class. Please try again.');
        }
      });
    }
  }
}
