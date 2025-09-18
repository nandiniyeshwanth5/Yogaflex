// admin-navbar.component.ts
import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-admin-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './admin-navbar.component.html',
  styleUrls: ['./admin-navbar.component.css']
})
export class AdminNavbarComponent {

  constructor(private router: Router) {}

  logout() {
    // 1. Clear user session or token
    localStorage.removeItem('authToken'); // adjust if using another key

    // 2. Navigate to login page
    this.router.navigate(['/login']);
  }
}
