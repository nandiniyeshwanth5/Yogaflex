import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, User, SignupRequest } from '../../../service/auth.service';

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
  selectedMembershipType: string = 'Free'; // Default to Free membership
  loading: boolean = false;

  constructor(private router: Router, private authService: AuthService) {}

  onSubmit() {
    if (!this.fullName || !this.email || !this.phone || !this.password || !this.confirmPassword) {
      alert('Please fill all fields.');
      return;
    }

    // Phone number validation
    if (!/^\d{10}$/.test(this.phone)) {
      alert('Phone number must be exactly 10 digits.');
      return;
    }

    if (this.password !== this.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    this.loading = true;

    const signupRequest: SignupRequest = {
      name: this.fullName,
      email: this.email,
      phone: this.phone,
      password: this.password,
      membershipType: this.selectedMembershipType
    };

    this.authService.signup(signupRequest).subscribe({
      next: (response: any) => {
        if (response.success) {
          // Create user object from response
          const user: User = {
            userId: response.userId,
            name: response.name,
            email: response.email,
            phone: this.phone,
            membershipType: this.selectedMembershipType
          };

          // Set current user in auth service
          this.authService.setCurrentUser(user);

          alert(`Account created successfully!\nWelcome ${response.name}`);

          // Reset form
          this.fullName = '';
          this.email = '';
          this.phone = '';
          this.password = '';
          this.confirmPassword = '';
          this.selectedMembershipType = 'Free';
          
          // Handle post-signup redirect
          this.authService.handlePostLoginRedirect();
        } else {
          alert('Signup failed: ' + response.message);
        }
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Signup error:', error);
        if (error.error && error.error.error) {
          alert('Signup failed: ' + error.error.error);
        } else {
          alert('Signup failed. Please try again.');
        }
        this.loading = false;
      }
    });
  }
}
