import { Component, OnInit, ChangeDetectorRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NavbarComponent } from '../navbar/navbar.component';
import { LandingDataService } from '../../../service/landing-data.service';
import { YogaClass } from '../../../model/yogaclass.model';
import { Trainer } from '../../../model/trainer.model';
import { Schedule } from '../../../model/schedule.model';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, NavbarComponent],
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.css']
})
export class LandingPageComponent implements OnInit, AfterViewInit {
  title: string = 'Your Yoga Journey Starts Here';
  subtitle: string = 'Explore yoga classes, meditation, and personalized training. Choose your module below to begin.';
  
  // Backend data
  yogaClasses: YogaClass[] = [];
  trainers: Trainer[] = [];
  schedules: Schedule[] = [];
  
  // Track loading state
  isLoading: boolean = true;
  dataLoaded: boolean = false;
  

  constructor(
    private landingDataService: LandingDataService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    console.log('🚀 LandingPageComponent ngOnInit - Using landing data service');
    
    // Subscribe to data from service
    this.landingDataService.yogaClasses$.subscribe(classes => {
      this.yogaClasses = classes;
      console.log('UI: Received yoga classes:', classes.length);
      this.cdr.detectChanges(); // Force change detection
    });

    this.landingDataService.trainers$.subscribe(trainers => {
      this.trainers = trainers;
      console.log('UI: Received trainers:', trainers.length);
      this.cdr.detectChanges(); // Force change detection
    });

    this.landingDataService.schedules$.subscribe(schedules => {
      this.schedules = schedules;
      console.log('UI: Received schedules:', schedules.length);
      this.cdr.detectChanges(); // Force change detection
    });

    this.landingDataService.isLoading$.subscribe(loading => {
      this.isLoading = loading;
    });

    this.landingDataService.dataLoaded$.subscribe(loaded => {
      this.dataLoaded = loaded;
    });

    // Load data through service
    this.landingDataService.loadData();
  }


  ngAfterViewInit(): void {
    // View initialized - no debug needed
  }



  // No outer close; booking is initiated by clicking card and finished in modal

  // ✅ Moved FAQ data INSIDE the class
  faqs = [
    {
      question: "How do I book a class?",
      answer: "Browse modules, pick a slot, and confirm your booking in real time.",
      open: false
    },
    
    {
      question: "Do I need prior yoga experience?",
      answer: "No, we have beginner-friendly as well as advanced classes.",
      open: false
    },
    {
      question: "Are offline sessions available?",
      answer: "Yes, our Standard and Premium plans include offline classes at studios.",
      open: false
    }
  ];

  toggleFAQ(index: number) {
    this.faqs[index].open = !this.faqs[index].open;
  }

  // TrackBy functions for better performance
  trackByTrainerId(index: number, trainer: Trainer): number {
    return trainer.trainerId;
  }

  trackByClassId(index: number, yogaClass: YogaClass): number {
    return yogaClass.classId;
  }
}
