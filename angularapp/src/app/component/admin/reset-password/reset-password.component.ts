import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../service/auth.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule],
  template: `
    <header class="navbar glass">
      <div class="brand">🌿 YogaFlex</div>
      <nav class="nav-links">
        <a routerLink="/website">Home</a>
        <a routerLink="/login">Login</a>
        <a routerLink="/signup">Sign Up</a>
      </nav>
    </header>

    <main class="page-center">
      <div class="card glass">
        <h2>Reset Your Password</h2>
        <p>Enter your new password below.</p>

        <!-- Reset Password Form -->
        <form class="form" (ngSubmit)="onSubmit()">
          <div class="input">
            <input
              type="email"
              placeholder="Your email address"
              [(ngModel)]="email"
              name="email"
              required
              readonly
            />
          </div>

          <div class="input">
            <input
              type="text"
              placeholder="Reset Token"
              [(ngModel)]="resetToken"
              name="resetToken"
              required
              readonly
            />
          </div>

          <div class="input">
            <input
              type="password"
              placeholder="New Password"
              [(ngModel)]="newPassword"
              name="newPassword"
              required
            />
          </div>

          <div class="input">
            <input
              type="password"
              placeholder="Confirm New Password"
              [(ngModel)]="confirmPassword"
              name="confirmPassword"
              required
            />
          </div>

          <button class="btn-primary" type="submit" [disabled]="loading">
            <span *ngIf="loading">Resetting Password...</span>
            <span *ngIf="!loading">Reset Password</span>
          </button>

          <div class="helper">
            Remember your password?
            <a routerLink="/login">Back to Login</a>
          </div>
        </form>
      </div>
    </main>

    <footer class="footer glass">
      <p>© 2025 YogaFlex. All rights reserved.</p>
    </footer>
  `,
  styles: [`
    /* Reset & Dark Background */
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      font-family: "Poppins", sans-serif;
    }

    :host {
      display: block;
      min-height: 100vh;
      background:
        linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.65)),
        url('/assets/yogaimage.jpeg') center center / cover no-repeat;
      color: #fff;
    }

    /* Glass Effect */
    .glass {
      background: rgba(255, 255, 255, 0.07);
      backdrop-filter: blur(20px);
      border-radius: 20px;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
    }

    /* Navbar */
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.2rem 5%;
      background: rgba(255, 255, 255, 0.05);
      backdrop-filter: blur(10px);
      border-radius: 0 0 20px 20px;
      box-shadow: 0 4px 15px rgba(0,0,0,0.5);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .brand {
      font-size: 1.5rem;
      font-weight: 700;
      color: #00ffff;
    }

    .nav-links a {
      margin-left: 25px;
      text-decoration: none;
      font-weight: 600;
      font-size: 1rem;
      background: linear-gradient(90deg, #00c6ff, #7b2ff7);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      transition: 0.3s ease;
    }

    .nav-links a:hover {
      opacity: 0.7;
    }

    /* Centered Layout */
    .page-center {
      flex: 1;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 60px 20px;
    }

    /* Card */
    .card {
      padding: 40px;
      max-width: 400px;
      width: 100%;
      text-align: center;
    }

    .card h2 {
      margin-bottom: 10px;
      font-size: 1.8rem;
      font-weight: bold;
    }

    .card p {
      margin-bottom: 25px;
      font-size: 1rem;
      color: #b0b0b0;
    }

    /* Form */
    .form {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .input {
      position: relative;
    }

    .input input {
      width: 100%;
      padding: 15px 20px;
      border: none;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.08);
      color: #fff;
      font-size: 1rem;
      transition: all 0.3s ease;
    }

    .input input:focus {
      outline: none;
      background: rgba(255, 255, 255, 0.12);
      box-shadow: 0 0 0 2px rgba(0, 198, 255, 0.3);
    }

    .input input::placeholder {
      color: rgba(255, 255, 255, 0.6);
    }

    .input input[readonly] {
      background: rgba(255, 255, 255, 0.05);
      color: rgba(255, 255, 255, 0.7);
    }

    /* Button */
    .btn-primary {
      padding: 15px 30px;
      border: none;
      border-radius: 12px;
      background: linear-gradient(90deg, #00c6ff, #7b2ff7);
      color: #000;
      font-weight: bold;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .btn-primary:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0, 198, 255, 0.3);
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
      transform: none;
    }

    /* Helper */
    .helper {
      font-size: 0.9rem;
      color: #b0b0b0;
    }

    .helper a {
      color: #00c6ff;
      text-decoration: none;
      font-weight: 600;
    }

    .helper a:hover {
      text-decoration: underline;
    }

    /* Footer */
    .footer {
      text-align: center;
      padding: 1.5rem;
      background: rgba(255,255,255,0.05);
      border-radius: 20px 20px 0 0;
      font-size: 0.9rem;
    }

    @media (max-width: 768px) {
      .navbar {
        flex-direction: column;
        gap: 15px;
      }

      .nav-links a {
        margin: 0 10px;
      }

      .card {
        padding: 30px 20px;
      }
    }
  `]
})
export class ResetPasswordComponent implements OnInit {
  email: string = '';
  resetToken: string = '';
  newPassword: string = '';
  confirmPassword: string = '';
  loading: boolean = false;

  constructor(private router: Router, private authService: AuthService) {}

  ngOnInit(): void {
    // Get the reset token and email from localStorage
    this.resetToken = localStorage.getItem('resetToken') || '';
    this.email = localStorage.getItem('resetEmail') || '';

    // If no token or email, redirect to login
    if (!this.resetToken || !this.email) {
      alert('Invalid reset link. Please request a new password reset.');
      this.router.navigate(['/login']);
    }
  }

  onSubmit() {
    if (!this.newPassword || !this.confirmPassword) {
      alert('Please fill all fields.');
      return;
    }

    if (this.newPassword !== this.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    if (this.newPassword.length < 6) {
      alert('Password must be at least 6 characters long.');
      return;
    }

    this.loading = true;

    this.authService.resetPassword(this.email, this.resetToken, this.newPassword).subscribe({
      next: (response: any) => {
        if (response.success) {
          alert('Password reset successfully! You can now login with your new password.');
          
          // Clear the reset data
          localStorage.removeItem('resetToken');
          localStorage.removeItem('resetEmail');
          
          // Redirect to login
          this.router.navigate(['/login']);
        } else {
          alert('Failed to reset password: ' + response.message);
        }
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Reset password error:', error);
        if (error.error && error.error.error) {
          alert('Error: ' + error.error.error);
        } else {
          alert('Failed to reset password. Please try again.');
        }
        this.loading = false;
      }
    });
  }
}
