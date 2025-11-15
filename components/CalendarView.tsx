
import React from 'react';
import type { ScheduleEntry } from '../types';

interface CalendarViewProps {
  schedule: ScheduleEntry[];
}

const isDayOff = (code: string) => {
    const lowerCode = code.toLowerCase();
    return ['f', 'folga', 'descanso'].includes(lowerCode);
}

const getShiftColor = (code: string): string => {
    const lowerCode = code.toLowerCase();
    if (lowerCode.startsWith('m')) { // Manhã
        return 'bg-yellow-100 border-yellow-300 text-yellow-900';
    }
    if (lowerCode.startsWith('t')) { // Tarde
        return 'bg-sky-100 border-sky-300 text-sky-900';
    }
    if (lowerCode.startsWith('n')) { // Noite
        return 'bg-indigo-200 border-indigo-400 text-indigo-900';
    }
    if (lowerCode.startsWith('s')) { // Turnos especiais (S1, S2...)
        return 'bg-teal-100 border-teal-300 text-teal-900';
    }
    return 'bg-gray-100 border-gray-300 text-gray-800'; // Padrão para outros códigos
}

export const CalendarView: React.FC<CalendarViewProps> = ({ schedule }) => {
  const scheduleMap = new Map<number, ScheduleEntry>(schedule.map(item => [item.day, item]));
  const totalDays = Math.max(31, ...Array.from(scheduleMap.keys()));
  
  const days = Array.from({ length: totalDays }, (_, i) => i + 1);

  const getDayClass = (entry?: ScheduleEntry) => {
    if (!entry) return 'bg-slate-50 text-slate-400 border-slate-200';
    if (isDayOff(entry.shiftCode)) return 'bg-slate-200 text-slate-700 border-slate-300';
    return getShiftColor(entry.shiftCode);
  };
  
  return (
    <div className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-2">
      {days.map(day => {
        const entry = scheduleMap.get(day);
        return (
          <div
            key={day}
            className={`rounded-lg p-2 flex flex-col h-28 border transition-all duration-200 ${getDayClass(entry)}`}
          >
            <div className="font-bold text-sm self-end opacity-80">{day}</div>
            {entry && (
              <div className="mt-auto text-xs flex flex-col justify-end flex-1">
                <p className="font-bold text-sm truncate">{entry.shiftCode}</p>
                <p className="truncate opacity-90">{entry.time}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
