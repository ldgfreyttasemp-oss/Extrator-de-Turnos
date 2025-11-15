
export interface ScheduleEntry {
  day: number;
  shiftCode: string;
  time: string;
  notes: string;
}

export type ViewType = 'table' | 'calendar';
