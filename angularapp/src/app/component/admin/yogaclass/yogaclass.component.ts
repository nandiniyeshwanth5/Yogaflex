import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { YogaClassService } from '../../../service/yogaclass.service';
import { YogaClass } from '../../../model/yogaclass.model';
import { BookingService } from '../../../service/booking.service';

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
  showCapacityModal = false;
  showEditModal = false;
  editingClass: YogaClass | null = null;
  newCapacity: number = 0;
  classBookings: Map<number, number> = new Map(); // classId -> booking count
  
  newYogaClass: Omit<YogaClass, 'classId'> = {
    className: '',
    description: '',
    duration: 0,
    capacity: 0,
    price: 0
  };

  constructor(
    private yogaClassService: YogaClassService,
    private bookingService: BookingService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadYogaClasses();
    this.loadBookingData();
  }

  loadYogaClasses(): void {
    this.yogaClassService.getAll().subscribe({
      next: (classes) => {
        this.yogaClasses = classes;
        this.cdr.detectChanges(); // Force change detection
        console.log('Yoga classes loaded:', classes);
      },
      error: (error) => {
        console.error('Error loading yoga classes:', error);
        // Don't show alert for loading errors, just log them
      }
    });
  }

  loadBookingData(): void {
    this.bookingService.getAll().subscribe({
      next: (bookings) => {
        // Count bookings per class (only confirmed bookings)
        this.classBookings.clear();
        bookings.forEach(booking => {
          if (booking.bookingStatus === 'CONFIRMED' && booking.schedule?.yogaClass?.className) {
            // Find the class by name since classId is not available in booking model
            const yogaClass = this.yogaClasses.find(c => c.className === booking.schedule?.yogaClass?.className);
            
            if (yogaClass) {
              const currentCount = this.classBookings.get(yogaClass.classId) || 0;
              this.classBookings.set(yogaClass.classId, currentCount + 1);
            }
          }
        });
        this.cdr.detectChanges(); // Force change detection
        console.log('Booking data loaded:', this.classBookings);
      },
      error: (error) => {
        console.error('Error loading booking data:', error);
      }
    });
  }

  openModal() {
    this.showModal = true;
    // Scroll to top of page when modal opens
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.newYogaClass = {
      className: '',
      description: '',
      duration: 0,
      capacity: 0,
      price: 0
    };
  }

  closeModal() {
    this.showModal = false;
  }

  editYogaClass(yogaClass: YogaClass) {
    this.editingClass = { ...yogaClass }; // Create a copy to avoid direct mutation
    this.showEditModal = true;
    // Scroll to top of page when modal opens
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  closeEditModal() {
    this.showEditModal = false;
    this.editingClass = null;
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

  updateYogaClass() {
    if (!this.editingClass) {
      alert('No class selected for editing.');
      return;
    }

    if (!this.editingClass.className || !this.editingClass.description || this.editingClass.duration <= 0 || this.editingClass.capacity <= 0) {
      alert('Please fill all fields with valid values.');
      return;
    }

    this.yogaClassService.update(this.editingClass.classId, this.editingClass).subscribe({
      next: (updatedClass) => {
        console.log('Yoga class updated:', updatedClass);
        this.loadYogaClasses();
        this.closeEditModal();
        alert('Yoga class updated successfully!');
      },
      error: (error) => {
        console.error('Error updating yoga class:', error);
        alert('Error updating yoga class. Please try again.');
      }
    });
  }

  deleteYogaClass(classId: number) {
    if (confirm('Are you sure you want to delete this yoga class?')) {
      this.yogaClassService.delete(classId).subscribe({
        next: () => {
          this.loadYogaClasses();
          this.loadBookingData(); // Refresh booking data too
          alert('Yoga class deleted successfully!');
        },
        error: (error) => {
          console.error('Error deleting yoga class:', error);
          
          // Check if it's a specific error about schedules/bookings
          let errorMessage = 'Error deleting yoga class. Please try again.';
          
          if (error.error && error.error.message) {
            errorMessage = error.error.message;
          } else if (error.message) {
            errorMessage = error.message;
          }
          
          alert(`❌ Delete Failed:\n\n${errorMessage}\n\n💡 Tip: Delete all schedules for this class first, then delete the class.`);
        }
      });
    }
  }

  // Capacity Management Methods
  getCurrentBookings(classId: number | undefined): number {
    if (!classId) return 0;
    return this.classBookings.get(classId) || 0;
  }

  getAvailableSpots(classId: number | undefined): number {
    if (!classId) return 0;
    const yogaClass = this.yogaClasses.find(c => c.classId === classId);
    if (!yogaClass) return 0;
    const currentBookings = this.getCurrentBookings(classId);
    return Math.max(0, yogaClass.capacity - currentBookings);
  }

  getCapacityStatus(classId: number | undefined): string {
    if (!classId) return 'status-available';
    const availableSpots = this.getAvailableSpots(classId);
    if (availableSpots === 0) return 'status-full';
    if (availableSpots <= 2) return 'status-almost-full';
    return 'status-available';
  }

  editCapacity(yogaClass: YogaClass) {
    this.editingClass = yogaClass;
    this.newCapacity = yogaClass.capacity;
    this.showCapacityModal = true;
  }

  closeCapacityModal() {
    this.showCapacityModal = false;
    this.editingClass = null;
    this.newCapacity = 0;
  }

  updateCapacity() {
    if (!this.editingClass || !this.editingClass.classId || !this.newCapacity || this.newCapacity <= 0) {
      alert('Please enter a valid capacity.');
      return;
    }

    // Check if new capacity is less than current bookings
    const currentBookings = this.getCurrentBookings(this.editingClass.classId);
    if (this.newCapacity < currentBookings) {
      if (!confirm(`Warning: New capacity (${this.newCapacity}) is less than current bookings (${currentBookings}). This may cause issues. Continue anyway?`)) {
        return;
      }
    }

    const updatedClass = { ...this.editingClass, capacity: this.newCapacity };
    
    this.yogaClassService.update(this.editingClass.classId, updatedClass).subscribe({
      next: (response) => {
        // Close modal first
        this.closeCapacityModal();
        
        // Update the local yoga class data immediately
        if (this.editingClass) {
          const classIndex = this.yogaClasses.findIndex(c => c.classId === this.editingClass!.classId);
          if (classIndex !== -1) {
            this.yogaClasses[classIndex].capacity = this.newCapacity;
          }
        }
        
        alert('Capacity updated successfully!');
      },
      error: (error) => {
        console.error('Error updating capacity:', error);
        alert('Error updating capacity. Please try again.');
      }
    });
  }

}
