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
    .home-container { 
      display: flex; 
      flex-direction: column; 
      align-items: center; 
      padding: 2rem; 
      width: 100%; 
      min-height: calc(100vh - 60px); 
      background: rgba(255,255,255,0.08);
      backdrop-filter: blur(10px);
      border-radius: 16px;
      border: 1px solid rgba(255,255,255,0.12);
      box-shadow: 0 12px 32px rgba(0,0,0,0.3);
      margin: 1rem;
    }
    
    .heading { 
      width: 100%; 
      max-width: 1100px; 
      margin: 0 0 2rem 0; 
      text-align: center;
    }
    
    h2 { 
      color: #00e5ff; 
      font-size: 2.5rem; 
      margin: 0 0 0.5rem 0; 
      font-weight: 700;
      text-shadow: 0 0 20px rgba(0, 229, 255, 0.3);
    }
    
    .intro { 
      color: #c7d4f5; 
      margin: 0; 
      font-size: 1.2rem;
      opacity: 0.9;
    }
    
    .card-grid { 
      display: grid; 
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); 
      gap: 1.5rem; 
      width: 100%; 
      max-width: 1100px; 
    }
    
    .card { 
      display: block; 
      background: rgba(255,255,255,0.05);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255,255,255,0.1); 
      border-radius: 16px; 
      padding: 2rem; 
      text-decoration: none; 
      color: #eaf1ff; 
      box-shadow: 0 8px 32px rgba(0,0,0,0.3); 
      transition: all 0.3s ease; 
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    
    .card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: linear-gradient(135deg, #00c6ff, #7b2ff7);
      opacity: 0;
      transition: opacity 0.3s ease;
    }
    
    .card:hover { 
      transform: translateY(-8px); 
      box-shadow: 0 16px 48px rgba(0,0,0,0.4); 
      background: rgba(255,255,255,0.08);
      border-color: rgba(0, 229, 255, 0.3);
    }
    
    .card:hover::before {
      opacity: 1;
    }
    
    .icon { 
      font-size: 3rem; 
      margin-bottom: 1rem; 
      display: block;
      filter: drop-shadow(0 0 10px rgba(0, 229, 255, 0.3));
    }
    
    .card h3 { 
      margin: 0 0 0.5rem 0; 
      color: #00e5ff; 
      font-size: 1.5rem;
      font-weight: 700;
      text-shadow: 0 0 15px rgba(0, 229, 255, 0.3);
    }
    
    .card p { 
      margin: 0; 
      color: #c7d4f5; 
      font-size: 1rem; 
      opacity: 0.9;
      line-height: 1.4;
    }
  `]
})
export class DashboardHomeComponent {
  constructor() {
    console.log('[YogaFlex] DashboardHomeComponent loaded');
  }
}
