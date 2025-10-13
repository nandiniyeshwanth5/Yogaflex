export interface YogaClass {
  classId: number;
  className: string;
  description: string;
  duration: number; // minutes
  capacity: number;
  price?: number; // class fee in rupees (optional for backward compatibility)
}


