
export interface NurseAvailability {
  unavailableDates: number[]; // Days of the month (1-31)
  unavailableDaysOfWeek: number[]; // 0 (Sun) to 6 (Sat)
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  department: string;
  avatarUrl: string;
  availability: NurseAvailability;
}

export interface GeneratedShift {
  type: 'เช้า' | 'บ่าย' | 'ดึก';
  nurse: Staff | null;
}

export interface MonthlySchedule {
  id: string;
  month: number;
  year: number;
  data: Record<number, GeneratedShift[]>;
  createdAt: string;
}

export interface Shift {
  id: string;
  name: string;
  timeRange: string;
  status: 'normal' | 'starting' | 'urgent';
  count: number;
  total: number;
  staffAvatars: string[];
  color: string;
}

export interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  type: 'info' | 'warning' | 'success';
  icon: string;
}
