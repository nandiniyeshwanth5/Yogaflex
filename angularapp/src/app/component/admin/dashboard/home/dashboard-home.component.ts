import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard-home',
  standalone: true,
  template: `
    <div class="home-container">
      <h2>Welcome to YogaFlex Dashboard 🎉</h2>
      <p class="intro">Quick access to manage your platform</p>

      <div class="card-grid">
        <div class="card">
          <h3>👤 Users</h3>
          <p>Manage registered users</p>
        </div>

        <div class="card">
          <h3>🧘 Trainers</h3>
          <p>Manage yoga trainers</p>
        </div>

        <div class="card">
          <h3>📋 Schedule</h3>
          <p>View and update class schedules</p>
        </div>

        <div class="card">
          <h3>💳 Payments</h3>
          <p>Track and manage payments</p>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .home-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 40px;
      width: 100%;
    }

    h2 {
      color: #0d1b3d;
      font-size: 2rem;
      margin-bottom: 10px;
    }

    .intro {
      color: #555;
      margin-bottom: 30px;
      font-size: 1.1rem;
    }

    .card-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 25px;
      width: 100%;
      max-width: 1000px;
    }

    .card {
      background: #fff;
      padding: 25px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
      text-align: center;
      transition: transform 0.3s, box-shadow 0.3s;
    }

    .card:hover {
      transform: translateY(-5px);
      box-shadow: 0 6px 18px rgba(0,0,0,0.12);
    }

    .card h3 {
      margin-bottom: 10px;
      color: #1d3557;
      font-size: 1.2rem;
    }

    .card p {
      font-size: 0.95rem;
      color: #555;
    }
  `]
})
export class DashboardHomeComponent {}
