import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="home-container">
      <div class="heading">
        <div>
          <h2>Welcome back, Admin 👋</h2>
          <p class="intro">Quick access to manage your platform</p>
        </div>
      </div>

      <div class="card-grid">
        <a class="card" routerLink="/admin/dashboard/user">
          <div class="icon">👤</div>
          <h3>Users</h3>
          <p>Manage registered users</p>
        </a>
        <a class="card" routerLink="/admin/dashboard/trainer">
          <div class="icon">🧘</div>
          <h3>Trainers</h3>
          <p>Manage yoga trainers</p>
        </a>
        <a class="card" routerLink="/admin/dashboard/schedule">
          <div class="icon">📋</div>
          <h3>Schedule</h3>
          <p>View and update class schedules</p>
        </a>
        <a class="card" routerLink="/admin/dashboard/payment">
          <div class="icon">💳</div>
          <h3>Payments</h3>
          <p>Track and manage payments</p>
        </a>
      </div>
    </div>
  `,
  styles: [`
    .home-container { display: flex; flex-direction: column; align-items: center; padding: 40px 24px; width: 100%; min-height: calc(100vh - 60px); }
    .heading { width: 100%; max-width: 1100px; margin: 0 0 18px 0; }
    h2 { color: #eaf1ff; font-size: 2rem; margin: 0 0 6px 0; }
    .intro { color: #b9c7e6; margin: 0; }
    .card-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 22px; width: 100%; max-width: 1100px; }
    .card { display: block; background: linear-gradient(135deg, #18c29c 0%, #2fb07b 100%); border: 1px solid rgba(255,255,255,0.22); border-radius: 14px; padding: 22px; text-decoration: none; color: #ffffff; box-shadow: 0 12px 28px rgba(0,0,0,0.28); transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease; text-align: center; }
    .card:hover { transform: translateY(-6px); box-shadow: 0 18px 38px rgba(0,0,0,0.4); filter: saturate(1.1); }
    .icon { font-size: 2.1rem; margin-bottom: 8px; text-shadow: 0 1px 2px rgba(0,0,0,0.4); }
    .card h3 { margin: 6px 0 6px; color: #ffffff; text-shadow: 0 1px 2px rgba(0,0,0,0.45); }
    .card p { margin: 0; color: #f4f9ff; font-size: .96rem; text-shadow: 0 1px 2px rgba(0,0,0,0.35); }
  `]
})
export class DashboardHomeComponent {
  constructor() {
    console.log('[YogaFlex] DashboardHomeComponent loaded');
  }
}
