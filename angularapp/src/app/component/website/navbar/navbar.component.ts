import { Component, Input, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookingModalComponent } from '../landing-page/booking-modal/booking-modal.component';
import { MyBookingsComponent } from '../landing-page/my-bookings/my-bookings.component';
import { YogaClass } from '../../../model/yogaclass.model';
import { Trainer } from '../../../model/trainer.model';
import { Schedule } from '../../../model/schedule.model';
import { AuthService } from '../../../service/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, BookingModalComponent, MyBookingsComponent],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  // Input data from parent component
  @Input() yogaClasses: YogaClass[] = [];
  @Input() trainers: Trainer[] = [];
  @Input() schedules: Schedule[] = [];
  
  showBookingModal: boolean = false;
  selectedClass: YogaClass | null = null;
  showMyBookings: boolean = false;
  showDropdown: boolean = false;

  constructor(private authService: AuthService) {}


  openBookingModal(yogaClass: YogaClass) {
    console.log('🎯 Navbar: Opening booking modal for:', yogaClass.className);
    
    // Check if user is authenticated
    if (!this.authService.isAuthenticated()) {
      console.log('User not authenticated, redirecting to login');
      this.authService.requireAuth('/landing');
      return;
    }

    this.selectedClass = yogaClass;
    this.showBookingModal = true;
    console.log('🎯 Navbar: Modal should be visible now');
  }

  closeBookingModal() {
    this.showBookingModal = false;
    this.selectedClass = null;
  }

  closeMyBookings() {
    this.showMyBookings = false;
  }

  openMyBookings() {
    // Check if user is authenticated
    if (!this.authService.isAuthenticated()) {
      console.log('User not authenticated, redirecting to login');
      this.authService.requireAuth('/landing');
      return;
    }

    this.showMyBookings = true;
  }

  isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }

  getCurrentUser() {
    return this.authService.getCurrentUser();
  }

  logout() {
    this.authService.logout();
  }

  toggleDropdown() {
    this.showDropdown = !this.showDropdown;
  }

  closeDropdown() {
    this.showDropdown = false;
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.dropdown')) {
      this.closeDropdown();
    }
  }
}
