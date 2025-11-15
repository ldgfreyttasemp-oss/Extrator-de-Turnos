
import React from 'react';
import type { ScheduleEntry } from '../types';
import { DownloadIcon } from './icons/DownloadIcon';

interface TableViewProps {
  schedule: ScheduleEntry[];
}

export const TableView: React.FC<TableViewProps> = ({ schedule }) => {
  const downloadCSV = () => {
    const headers = "Dia,Turno / Código,Horário,Observações\n";
    const csvContent = schedule.map(row =>
      `${row.day},"${row.shiftCode.replace(/"/g, '""')}","${row.time.replace(/"/g, '""')}","${row.notes.replace(/"/g, '""')}"`
    ).join("\n");
    const fullCsv = headers + csvContent;

    const blob = new Blob([fullCsv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    if (link.download !== undefined) {
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", "escala.csv");
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  return (
    <div className="flex flex-col">
      <div className="self-end mb-4">
        <button 
          onClick={downloadCSV} 
          className="flex items-center gap-2 bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors text-sm">
          <DownloadIcon className="w-4 h-4" />
          Baixar CSV
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead className="bg-slate-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Dia</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Turno / Código</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Horário</th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Observações</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-slate-200">
            {schedule.map((entry, index) => (
              <tr key={index} className="hover:bg-slate-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{entry.day}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{entry.shiftCode}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{entry.time}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{entry.notes || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
