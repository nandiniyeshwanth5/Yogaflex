import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // For *ngIf, *ngFor
import { RouterModule } from '@angular/router'; // For routerLink

@Component({
  selector: 'app-landing-page',
  standalone: true, // 👈 marks it as standalone
  imports: [CommonModule, RouterModule], // 👈 import CommonModule and RouterModule
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css']
})
export class LandingPageComponent {

  title: string = 'Your Yoga Journey Starts Here';
  subtitle: string = 'Explore yoga classes, meditation, and personalized training. Choose your module below to begin.';
  modules: string[] = ['Morning Yoga', 'Power Yoga', 'Meditation', 'Advanced Yoga'];

  constructor() { 
    console.log('Landing Page loaded');
  }
}

