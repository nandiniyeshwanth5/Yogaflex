import { Trainer } from './trainer.model';
import { YogaClass } from './yogaclass.model';

export interface Schedule {
  scheduleId: number;
  yogaClass: YogaClass; // backend returns full object
  trainer: Trainer;     // backend returns full object
  date: string; // ISO date
  startTime: string; // HH:mm[:ss]
  endTime: string;   // HH:mm[:ss]
}


