import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, User } from '../../../service/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule], // 👈 added CommonModule
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  showPassword: boolean = false;

  showForgotPassword: boolean = false;
  resetEmail: string = '';
  loading: boolean = false;

  constructor(private router: Router, private authService: AuthService) {}

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  onSubmit() {
    if (!this.email || !this.password) {
      alert('Please fill all fields.');
      return;
    }

    this.loading = true;

    this.authService.login(this.email, this.password).subscribe({
      next: (response: any) => {
        if (response.success) {
          // Create user object from response
          const user: User = {
            userId: response.userId,
            name: response.name,
            email: response.email,
            phone: '', // Not provided in login response
            membershipType: response.membershipType || 'Free' // Use actual membership from backend
          };

          // Set current user in auth service
          this.authService.setCurrentUser(user);

          alert(`Login successful!\nWelcome ${response.name}`);
          this.email = '';
          this.password = '';
          
          // Handle post-login redirect
          this.authService.handlePostLoginRedirect();
        } else {
          alert('Login failed: ' + response.message);
        }
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Login error:', error);
        if (error.error && error.error.error) {
          alert('Login failed: ' + error.error.error);
        } else {
          alert('Login failed. Please try again.');
        }
        this.loading = false;
      }
    });
  }

  openForgotPassword(event: Event) {
    event.preventDefault();
    this.showForgotPassword = true;
  }

  closeForgotPassword() {
    this.showForgotPassword = false;
  }

  onForgotPassword() {
    if (!this.resetEmail) {
      alert('Please enter a valid email.');
      return;
    }

    this.authService.forgotPassword(this.resetEmail).subscribe({
      next: (response: any) => {
        if (response.success) {
          // In a real application, you would send an email with the reset token
          // For demo purposes, we'll show the token in an alert
          alert(`Password reset instructions sent to ${this.resetEmail}\n\nReset Token: ${response.resetToken}\n\n(For demo purposes - in production this would be sent via email)`);
          
          // Store the reset token for the reset password page
          localStorage.setItem('resetToken', response.resetToken);
          localStorage.setItem('resetEmail', this.resetEmail);
          
          this.resetEmail = '';
          this.closeForgotPassword();
          
          // Redirect to reset password page
          this.router.navigate(['/reset-password']);
        } else {
          alert('Failed to send reset instructions: ' + response.message);
        }
      },
      error: (error: any) => {
        console.error('Forgot password error:', error);
        if (error.error && error.error.error) {
          alert('Error: ' + error.error.error);
        } else {
          alert('Failed to send reset instructions. Please try again.');
        }
      }
    });
  }
}
