import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../../service/user.service';
import { User } from '../../../model/user.model';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="user-container">
      <h2>👤 Manage Users</h2>

      <!-- Create User Form (aligned with backend) -->
      <div class="form-grid">
        <input type="text" placeholder="Name" [(ngModel)]="newUser.name" />
        <input type="email" placeholder="Email" [(ngModel)]="newUser.email" />
        <input type="tel" placeholder="Phone" [(ngModel)]="newUser.phone" />
        <select [(ngModel)]="newUser.membershipType">
          <option value="" disabled selected>Membership Type</option>
          <option value="Free">Free</option>
          <option value="Monthly">Monthly</option>
          <option value="Yearly">Yearly</option>
        </select>
        <input type="password" placeholder="Password" [(ngModel)]="newUser.password" />
        <button class="add-btn" (click)="createUser()" type="button">➕ Add User</button>
      </div>

      <!-- Search -->
      <input type="text" placeholder="🔍 Search users..." [(ngModel)]="searchText" />

      <!-- User Table -->
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Membership</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let user of filteredUsers()">
            <td>{{ user.userId }}</td>
            <td>{{ user.name }}</td>
            <td>{{ user.email }}</td>
            <td>{{ user.phone }}</td>
            <td>{{ user.membershipType }}</td>
            <td>
              <button class="delete-btn" (click)="deleteUser(user.userId)">🗑️</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .user-container {
      background: rgba(255,255,255,0.08);
      padding: 2rem;
      border-radius: 16px;
      border: 1px solid rgba(255,255,255,0.12);
      box-shadow: 0 12px 32px rgba(0,0,0,0.3);
      color: #eaf1ff;
      backdrop-filter: blur(10px);
    }
    h2 {
      margin-bottom: 1.5rem;
      color: #00e5ff;
      font-size: 1.8rem;
      font-weight: 700;
      text-align: center;
      text-shadow: 0 0 10px rgba(0, 229, 255, 0.3);
    }
    .form-grid {
      display: grid;
      grid-template-columns: 1.4fr 2fr 1.6fr 1fr 1.6fr auto; /* name, email, phone, membership, password, button */
      gap: 1rem;
      margin-bottom: 2rem;
      align-items: stretch;
      background: rgba(255,255,255,0.05);
      padding: 1.5rem;
      border-radius: 12px;
      border: 1px solid rgba(255,255,255,0.1);
    }
    .form-grid input,
    .form-grid select {
      width: 100%;
      padding: 0.75rem 1rem;
      border-radius: 10px;
      border: 2px solid rgba(255,255,255,0.2);
      background: rgba(255,255,255,0.1);
      color: #eaf1ff;
      outline: none;
      height: 48px;
      box-sizing: border-box;
      transition: all 0.3s ease;
      font-size: 0.95rem;
    }
    .form-grid input:focus,
    .form-grid select:focus {
      border-color: #00e5ff;
      background: rgba(255,255,255,0.15);
      box-shadow: 0 0 15px rgba(0, 229, 255, 0.2);
    }
    .form-grid input::placeholder { color: #c7d4f5; }
    .form-grid select option { color: #0b142b; }
    @media (max-width: 900px) {
      .form-grid { grid-template-columns: repeat(3, 1fr); }
    }
    @media (max-width: 600px) {
      .form-grid { grid-template-columns: 1fr; }
      .add-btn { width: 100%; }
    }
    .form-grid .add-btn { 
      justify-self: stretch; 
      align-self: stretch;
      height: auto;
      padding: 0.75rem 1.5rem;
    }
    .add-btn {
      background: linear-gradient(135deg, #00c6ff, #7b2ff7);
      color: white;
      border: none;
      padding: 0.75rem 1.5rem;
      border-radius: 10px;
      cursor: pointer;
      margin-bottom: 10px;
      box-shadow: 0 8px 20px rgba(0, 198, 255, 0.3);
      font-weight: 600;
      font-size: 0.95rem;
      transition: all 0.3s ease;
      height: 48px;
    }
    .add-btn:hover { 
      transform: translateY(-2px);
      box-shadow: 0 12px 25px rgba(0, 198, 255, 0.4);
      filter: brightness(1.1);
    }
    input[type="text"] {
      width: 100%;
      padding: 0.75rem 1rem;
      margin-bottom: 1.5rem;
      border: 2px solid rgba(255,255,255,0.2);
      border-radius: 10px;
      background: rgba(255,255,255,0.1);
      color: #eaf1ff;
      outline: none;
      transition: all 0.3s ease;
      font-size: 0.95rem;
    }
    input[type="text"]:focus {
      border-color: #00e5ff;
      background: rgba(255,255,255,0.15);
      box-shadow: 0 0 15px rgba(0, 229, 255, 0.2);
    }
    input[type="text"]::placeholder { color: #c7d4f5; }
    table {
      width: 100%;
      border-collapse: collapse;
      background: rgba(255,255,255,0.08);
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 12px;
      overflow: hidden;
      color: #eaf1ff;
      table-layout: fixed;
      box-shadow: 0 8px 25px rgba(0,0,0,0.2);
    }
    thead th { white-space: nowrap; }
    td, th { overflow: hidden; text-overflow: ellipsis; vertical-align: middle; }
    /* Column widths: ID, Name, Email, Phone, Membership, Actions */
    thead th:nth-child(1), tbody td:nth-child(1) { width: 80px; text-align: right; }
    thead th:nth-child(2), tbody td:nth-child(2) { width: 20%; }
    thead th:nth-child(3), tbody td:nth-child(3) { width: 28%; }
    thead th:nth-child(4), tbody td:nth-child(4) { width: 18%; }
    thead th:nth-child(5), tbody td:nth-child(5) { width: 14%; }
    thead th:nth-child(6), tbody td:nth-child(6) { width: 10%; text-align: center; }
    /* Long strings wrap gracefully */
    td:nth-child(2), td:nth-child(3) { word-break: break-word; }
    th, td {
      padding: 1rem;
      border-bottom: 1px solid rgba(255,255,255,0.1);
      text-align: left;
    }
    th {
      background: linear-gradient(135deg, #00c6ff, #7b2ff7);
      color: #ffffff;
      font-weight: 600;
      text-shadow: 0 1px 2px rgba(0,0,0,0.3);
    }
    tbody tr:nth-child(even) { background: rgba(255,255,255,0.05); }
    tbody tr:hover { 
      background: rgba(0,198,255,0.15);
      transform: scale(1.01);
      transition: all 0.2s ease;
    }
    .edit-btn {
      background: linear-gradient(135deg, #ffc107, #ff8c00);
      border: none;
      padding: 0.5rem 0.75rem;
      border-radius: 8px;
      cursor: pointer;
      color: #000;
      font-weight: 600;
      transition: all 0.3s ease;
      box-shadow: 0 4px 12px rgba(255, 193, 7, 0.3);
    }
    .edit-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(255, 193, 7, 0.4);
    }
    .delete-btn {
      background: linear-gradient(135deg, #dc3545, #c82333);
      border: none;
      padding: 0.5rem 0.75rem;
      border-radius: 8px;
      color: white;
      cursor: pointer;
      margin-left: 0.5rem;
      font-weight: 600;
      transition: all 0.3s ease;
      box-shadow: 0 4px 12px rgba(220, 53, 69, 0.3);
    }
    .delete-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 16px rgba(220, 53, 69, 0.4);
    }
  `]
})
export class UserComponent implements OnInit {
  searchText = '';
  users: User[] = [];
  newUser: Omit<User, 'userId'> = {
    name: '', email: '', phone: '', membershipType: '', password: ''
  };

  constructor(private userService: UserService) {}

  ngOnInit(): void { this.loadUsers(); }

  loadUsers(): void {
    console.log('Loading users...');
    this.userService.getAll().subscribe({
      next: (users) => {
        console.log('✅ Users loaded successfully:', users);
        this.users = users;
      },
      error: (error) => {
        console.error('❌ Error loading users:', error);
        console.error('Error status:', error.status);
        console.error('Error message:', error.message);
      }
    });
  }

  filteredUsers(): User[] {
    const q = this.searchText.toLowerCase();
    return this.users.filter(u =>
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q)
    );
  }

  createUser(): void {
    const { name, email, phone, membershipType, password } = this.newUser;
    if (!name || !email || !phone || !membershipType || !password) {
      alert('Please fill all fields');
      return;
    }
    
    this.userService.create(this.newUser).subscribe({
      next: (user) => {
        console.log('✅ User created successfully:', user);
        alert('User created successfully!');
        this.newUser = { name: '', email: '', phone: '', membershipType: '', password: '' };
        this.loadUsers();
      },
      error: (error) => {
        console.error('❌ Error creating user:', error);
        alert('Error creating user: ' + (error.message || 'Unknown error'));
      }
    });
  }

  testClick(): void {
    console.log('Test button clicked!');
    alert('Test button works!');
  }

  deleteUser(userId: number): void {
    if (!confirm('Delete this user?')) return;
    this.userService.delete(userId).subscribe(() => this.loadUsers());
  }
}
