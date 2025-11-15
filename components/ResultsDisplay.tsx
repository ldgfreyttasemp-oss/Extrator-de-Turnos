
import React, { useState } from 'react';
import type { ScheduleEntry, ViewType } from '../types';
import { TableView } from './TableView';
import { CalendarView } from './CalendarView';
import { TableIcon } from './icons/TableIcon';
import { CalendarIcon } from './icons/CalendarIcon';
import { ResetIcon } from './icons/ResetIcon';

interface ResultsDisplayProps {
  schedule: ScheduleEntry[];
  onReset: () => void;
}

export const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ schedule, onReset }) => {
  const [activeView, setActiveView] = useState<ViewType>('calendar');

  const TabButton = ({ viewType, icon, label }: { viewType: ViewType; icon: React.ReactNode; label: string; }) => (
    <button
      onClick={() => setActiveView(viewType)}
      className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-md transition-colors ${
        activeView === viewType
          ? 'bg-sky-600 text-white'
          : 'text-slate-600 hover:bg-slate-200'
      }`}
    >
      {icon}
      {label}
    </button>
  );

  return (
    <div className="p-4 md:p-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
        <div className="flex items-center bg-slate-100 p-1 rounded-lg">
          <TabButton viewType="calendar" icon={<CalendarIcon className="w-5 h-5" />} label="Calendário" />
          <TabButton viewType="table" icon={<TableIcon className="w-5 h-5" />} label="Tabela" />
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-2 bg-slate-200 text-slate-800 font-bold py-2 px-4 rounded-lg hover:bg-slate-300 transition-colors text-sm"
        >
          <ResetIcon className="w-4 h-4" />
          Analisar Outro
        </button>
      </div>

      <div className="min-h-[400px]">
        {activeView === 'calendar' ? <CalendarView schedule={schedule} /> : <TableView schedule={schedule} />}
      </div>
    </div>
  );
};
