
import React from 'react';
import { BookOpen, Moon, Sun, Download } from 'lucide-react';

interface HeaderProps {
    isDarkMode: boolean;
    setIsDarkMode: (value: boolean) => void;
    reportYear: string;
    setReportYear: (value: string) => void;
    onGenerate: () => void;
}

export const Header: React.FC<HeaderProps> = ({
    isDarkMode,
    setIsDarkMode,
    reportYear,
    setReportYear,
    onGenerate
}) => {
    return (
        <header className="bg-slate-900 dark:bg-black text-white py-8 px-4 shadow-xl transition-colors duration-300">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-4">
                    <div className="bg-blue-600 p-3 rounded-xl shadow-lg shadow-blue-900/20">
                        <BookOpen size={32} />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight">Daniel Malacara Doblado</h1>
                        <p className="text-slate-400 font-medium">Gestión de Citas Académicas - CIO</p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={() => setIsDarkMode(!isDarkMode)}
                        className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                        title="Alternar Modo Oscuro"
                    >
                        {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                    </button>

                    <div className="flex items-center gap-4 bg-slate-800/50 p-2 rounded-lg border border-slate-700 backdrop-blur-sm">
                        <div className="flex flex-col px-2">
                            <span className="text-xs text-slate-400 uppercase font-semibold">Año del Reporte</span>
                            <input
                                type="number"
                                value={reportYear}
                                onChange={(e) => setReportYear(e.target.value)}
                                className="bg-transparent text-xl font-bold w-20 outline-none text-white focus:text-blue-400 transition-colors"
                            />
                        </div>
                        <button
                            onClick={onGenerate}
                            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 transition-colors px-6 py-3 rounded-lg font-bold shadow-lg"
                        >
                            <Download size={20} />
                            Generar PDF
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};
