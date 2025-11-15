
import React, { useState, useCallback } from 'react';
import type { ScheduleEntry, ViewType } from './types';
import { extractSchedule } from './services/geminiService';
import { FileUpload } from './components/FileUpload';
import { ResultsDisplay } from './components/ResultsDisplay';
import { Loader } from './components/Loader';
import { ScheduleIcon } from './components/icons/ScheduleIcon';
import { SparklesIcon } from './components/icons/SparklesIcon';

const App: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [personName, setPersonName] = useState<string>('');
  const [schedule, setSchedule] = useState<ScheduleEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleFileChange = useCallback((selectedFile: File | null) => {
    setFile(selectedFile);
    setError(null);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !personName.trim()) {
      setError('Por favor, carregue um arquivo e insira um nome.');
      return;
    }
    setError(null);
    setIsLoading(true);
    setSchedule(null);

    try {
      const result = await extractSchedule(file, personName);
      setSchedule(result);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Ocorreu um erro desconhecido.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFile(null);
    setPersonName('');
    setSchedule(null);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans">
      <main className="container mx-auto px-4 py-8 md:py-16">
        <header className="text-center mb-12">
          <ScheduleIcon className="w-16 h-16 mx-auto text-sky-600 mb-4" />
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 tracking-tight">
            Shift Extractor AI
          </h1>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Extraia escalas de trabalho de imagens ou PDFs com a ajuda da IA.
          </p>
        </header>
        
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl shadow-slate-300/60 overflow-hidden">
          {isLoading ? (
            <Loader />
          ) : schedule ? (
            <ResultsDisplay schedule={schedule} onReset={handleReset} />
          ) : (
            <div className="p-6 md:p-10">
              <form onSubmit={handleSubmit} className="space-y-6">
                <FileUpload onFileChange={handleFileChange} currentFile={file} />
                <div>
                  <label htmlFor="personName" className="block text-sm font-medium text-slate-700 mb-1">
                    Nome do Funcionário
                  </label>
                  <input
                    id="personName"
                    type="text"
                    value={personName}
                    onChange={(e) => setPersonName(e.target.value)}
                    placeholder="Ex: João da Silva"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition-colors"
                    required
                  />
                </div>
                {error && <p className="text-red-600 text-sm">{error}</p>}
                <button
                  type="submit"
                  disabled={!file || !personName.trim()}
                  className="w-full flex items-center justify-center gap-2 bg-sky-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-sky-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 transition-transform transform hover:scale-[1.02] disabled:bg-slate-400 disabled:cursor-not-allowed disabled:transform-none"
                >
                  <SparklesIcon className="w-5 h-5" />
                  <span>Extrair Escala</span>
                </button>
              </form>
            </div>
          )}
        </div>
        <footer className="text-center mt-12 text-slate-500 text-sm">
            <p>Powered by Gemini API</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
