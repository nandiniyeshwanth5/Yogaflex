import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; // 👈 Required for *ngIf

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, CommonModule], // 👈 added CommonModule
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  fullName: string = '';
  phone: string = '';
  password: string = '';

  showForgotPassword: boolean = false;
  resetEmail: string = '';

  constructor(private router: Router) {}

  onSubmit() {
    if (this.fullName && this.phone && this.password) {
      console.log('Login Data:', { fullName: this.fullName, phone: this.phone, password: this.password });
      alert(`Login successful!\nWelcome ${this.fullName}`);
      this.router.navigate(['/website']);
      this.fullName = '';
      this.phone = '';
      this.password = '';
    } else {
      alert('Please fill all fields.');
    }
  }

  openForgotPassword(event: Event) {
    event.preventDefault();
    this.showForgotPassword = true;
  }

  closeForgotPassword() {
    this.showForgotPassword = false;
  }

  onForgotPassword() {
    if (this.resetEmail) {
      alert(`Password reset link sent to ${this.resetEmail}`);
      console.log('Reset Email:', this.resetEmail);
      this.resetEmail = '';
      this.closeForgotPassword();
    } else {
      alert('Please enter a valid email.');
    }
  }
}
