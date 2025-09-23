import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookingModalComponent } from './booking-modal/booking-modal.component'; // correct relative path

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, BookingModalComponent],
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css']
})
export class LandingPageComponent {
  title: string = 'Your Yoga Journey Starts Here';
  subtitle: string = 'Explore yoga classes, meditation, and personalized training. Choose your module below to begin.';
  modules: string[] = ['Morning Yoga', 'Power Yoga', 'Meditation', 'Advanced Yoga'];

  showBookingModal: boolean = false;
  selectedModule: string = '';

  openBookingModal(module: string) {
    this.selectedModule = module;
    this.showBookingModal = true;
  }

  closeBookingModal() {
    this.showBookingModal = false;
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
