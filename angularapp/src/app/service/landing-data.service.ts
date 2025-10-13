import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { YogaClass } from '../model/yogaclass.model';
import { Trainer } from '../model/trainer.model';
import { Schedule } from '../model/schedule.model';
import { YogaClassService } from './yogaclass.service';
import { TrainerService } from './trainer.service';
import { ScheduleService } from './schedule.service';

@Injectable({
  providedIn: 'root'
})
export class LandingDataService {
  private yogaClassesSubject = new BehaviorSubject<YogaClass[]>([]);
  private trainersSubject = new BehaviorSubject<Trainer[]>([]);
  private schedulesSubject = new BehaviorSubject<Schedule[]>([]);
  private isLoadingSubject = new BehaviorSubject<boolean>(false);
  private dataLoadedSubject = new BehaviorSubject<boolean>(false);

  public yogaClasses$ = this.yogaClassesSubject.asObservable();
  public trainers$ = this.trainersSubject.asObservable();
  public schedules$ = this.schedulesSubject.asObservable();
  public isLoading$ = this.isLoadingSubject.asObservable();
  public dataLoaded$ = this.dataLoadedSubject.asObservable();

  constructor(
    private yogaClassService: YogaClassService,
    private trainerService: TrainerService,
    private scheduleService: ScheduleService
  ) {}

  loadData(): void {
    // Check if data is already loaded
    if (this.dataLoadedSubject.value) {
      console.log('✅ LANDING DATA SERVICE: Data already loaded, skipping reload');
      return;
    }

    console.log('🔄 LANDING DATA SERVICE: Starting data load');
    console.log('🔄 LANDING DATA SERVICE: Current dataLoaded state:', this.dataLoadedSubject.value);
    this.isLoadingSubject.next(true);

    // Load yoga classes
    this.yogaClassService.getAll().subscribe({
      next: (classes) => {
        console.log('✅ LANDING DATA SERVICE: Yoga classes loaded:', classes.length);
        this.yogaClassesSubject.next(classes);
        this.isLoadingSubject.next(false);
        this.dataLoadedSubject.next(true);
      },
      error: (error) => {
        console.error('❌ LANDING DATA SERVICE: Error loading yoga classes:', error);
        this.isLoadingSubject.next(false);
        this.dataLoadedSubject.next(true); // Set to true even on error to prevent retries
      }
    });

    // Load trainers
    this.trainerService.getAll().subscribe({
      next: (trainers) => {
        console.log('✅ LANDING DATA SERVICE: Trainers loaded:', trainers.length);
        this.trainersSubject.next(trainers);
      },
      error: (error) => {
        console.error('❌ LANDING DATA SERVICE: Error loading trainers:', error);
      }
    });

    // Load schedules
    this.scheduleService.getAll().subscribe({
      next: (schedules) => {
        console.log('✅ LANDING DATA SERVICE: Schedules loaded:', schedules.length);
        this.schedulesSubject.next(schedules);
      },
      error: (error) => {
        console.error('❌ LANDING DATA SERVICE: Error loading schedules:', error);
      }
    });
  }

  // Get current values
  getYogaClasses(): YogaClass[] {
    return this.yogaClassesSubject.value;
  }

  getTrainers(): Trainer[] {
    return this.trainersSubject.value;
  }

  getSchedules(): Schedule[] {
    return this.schedulesSubject.value;
  }

  getIsLoading(): boolean {
    return this.isLoadingSubject.value;
  }

  getDataLoaded(): boolean {
    return this.dataLoadedSubject.value;
  }
}
