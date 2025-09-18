import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="user-container">
      <h2>👤 Manage Users</h2>

      <!-- Add User Button -->
      <button class="add-btn" (click)="addUser()">➕ Add User</button>

      <!-- Search -->
      <input type="text" placeholder="🔍 Search users..." [(ngModel)]="searchText" />

      <!-- User Table -->
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let user of filteredUsers()">
            <td>{{ user.name }}</td>
            <td>{{ user.email }}</td>
            <td>
              <select [(ngModel)]="user.role" (change)="updateRole(user)">
                <option>User</option>
                <option>Trainer</option>
                <option>Admin</option>
              </select>
            </td>
            <td>
              <label class="switch">
                <input type="checkbox" [(ngModel)]="user.active" (change)="toggleStatus(user)">
                <span class="slider"></span>
              </label>
            </td>
            <td>
              <button class="edit-btn" (click)="editUser(user)">✏️</button>
              <button class="delete-btn" (click)="deleteUser(user)">🗑️</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  `,
  styles: [`
    .user-container {
      background: #fff;
      padding: 20px;
      border-radius: 12px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    h2 {
      margin-bottom: 15px;
      color: #0d1b3d;
    }
    .add-btn {
      background: #00c6ff;
      color: white;
      border: none;
      padding: 8px 14px;
      border-radius: 6px;
      cursor: pointer;
      margin-bottom: 10px;
    }
    .add-btn:hover { background: #0099cc; }
    input[type="text"] {
      width: 100%;
      padding: 8px 12px;
      margin-bottom: 15px;
      border: 1px solid #ccc;
      border-radius: 6px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
    }
    th, td {
      padding: 12px;
      border-bottom: 1px solid #eee;
      text-align: left;
    }
    th {
      background: #f5f5f5;
    }
    .edit-btn {
      background: #ffc107;
      border: none;
      padding: 6px 10px;
      border-radius: 5px;
      cursor: pointer;
    }
    .delete-btn {
      background: #dc3545;
      border: none;
      padding: 6px 10px;
      border-radius: 5px;
      color: white;
      cursor: pointer;
      margin-left: 5px;
    }
    /* Toggle Switch */
    .switch {
      position: relative;
      display: inline-block;
      width: 40px;
      height: 20px;
    }
    .switch input { display: none; }
    .slider {
      position: absolute;
      cursor: pointer;
      top: 0; left: 0; right: 0; bottom: 0;
      background-color: #ccc;
      transition: 0.4s;
      border-radius: 20px;
    }
    .slider:before {
      position: absolute;
      content: "";
      height: 16px;
      width: 16px;
      left: 2px;
      bottom: 2px;
      background-color: white;
      transition: 0.4s;
      border-radius: 50%;
    }
    input:checked + .slider {
      background-color: #00c6ff;
    }
    input:checked + .slider:before {
      transform: translateX(20px);
    }
  `]
})
export class UserComponent {
  searchText = '';
  users = [
    { name: 'Alice', email: 'alice@example.com', role: 'User', active: true },
    { name: 'Bob', email: 'bob@example.com', role: 'Trainer', active: false },
    { name: 'Charlie', email: 'charlie@example.com', role: 'Admin', active: true }
  ];

  filteredUsers() {
    return this.users.filter(u =>
      u.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
      u.email.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  addUser() {
    alert('Add user modal will open here');
  }

  editUser(user: any) {
    alert(`Edit ${user.name}`);
  }

  deleteUser(user: any) {
    if (confirm(`Delete ${user.name}?`)) {
      this.users = this.users.filter(u => u !== user);
    }
  }

  updateRole(user: any) {
    console.log(`Role updated: ${user.name} → ${user.role}`);
  }

  toggleStatus(user: any) {
    console.log(`${user.name} is now ${user.active ? 'Active' : 'Inactive'}`);
  }
}
