import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; // 👈 Required for *ngIf

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule], // 👈 added CommonModule
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  fullName: string = '';
  email: string = '';
  phone: string = '';
  password: string = '';
  confirmPassword: string = '';

  constructor(private router: Router) {}

  onSubmit() {
    if (!this.fullName || !this.email || !this.phone || !this.password || !this.confirmPassword) {
      alert('Please fill all fields.');
      return;
    }

    if (this.password !== this.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    console.log('Sign Up Data:', {
      fullName: this.fullName,
      email: this.email,
      phone: this.phone,
      password: this.password
    });

    alert(`Account created for ${this.fullName}`);

    // Redirect to Home page after signup
    this.router.navigate(['/website']);

    // Reset form
    this.fullName = '';
    this.email = '';
    this.phone = '';
    this.password = '';
    this.confirmPassword = '';
  }
}
