import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-booking-modal',
  standalone: true,  // ✅ must be standalone
  imports: [CommonModule, FormsModule],
  templateUrl: './booking-modal.component.html',
  styleUrls: ['./booking-modal.component.css']
})
export class BookingModalComponent {
  @Input() module!: string;
  @Output() close = new EventEmitter<void>();

  userName: string = '';
  email: string = '';

  submitBooking() {
    console.log(`Booking for ${this.module}:`, this.userName, this.email);
    alert(`Booking requested for ${this.module}\nName: ${this.userName}\nEmail: ${this.email}`);
    this.close.emit();
  }
}
