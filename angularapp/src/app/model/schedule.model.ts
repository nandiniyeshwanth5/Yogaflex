export interface Schedule {
  scheduleId: number;
  yogaClassId: number;
  trainerId: number;
  date: string; // ISO date
  startTime: string; // HH:mm[:ss]
  endTime: string;   // HH:mm[:ss]
}


