
import React from 'react';

export const Loader: React.FC = () => {
    return (
        <div className="flex flex-col items-center justify-center p-10 min-h-[400px]">
            <div className="w-12 h-12 border-4 border-slate-200 border-t-sky-600 rounded-full animate-spin"></div>
            <p className="mt-4 text-slate-600 font-semibold">Analisando sua escala...</p>
            <p className="mt-1 text-sm text-slate-500">Isso pode levar alguns instantes.</p>
        </div>
    );
}
