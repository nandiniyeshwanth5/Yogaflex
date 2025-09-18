import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router'; // <-- ADD THIS

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css'],
  standalone: true,
  imports: [FormsModule, RouterModule] // <-- ADD RouterModule
})
export class BookingComponent {
  trainer: string = '';
  slot: string = '';

  onSubmit() {
    if (!this.trainer || !this.slot) {
      alert('Please select a trainer and a time slot!');
      return;
    }

    console.log('Booking Data:', { trainer: this.trainer, slot: this.slot });
    alert(`Booking confirmed!\nTrainer: ${this.trainer}\nSlot: ${this.slot}`);

    // Reset form
    this.trainer = '';
    this.slot = '';
  }
}
