
import React from 'react';
import Papa from 'papaparse';
import { BookOpen, FileUp, Users, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Paper, Citation } from '../types';
import { PaperArraySchema, CitationArraySchema } from '../lib/validators';

interface UploadSectionProps {
    onPapersLoaded: (papers: Paper[]) => void;
    onCitationsLoaded: (citations: Citation[]) => void;
    onMagicImport: (text: string) => void;
    onError: (msg: string) => void;
}

export const UploadSection: React.FC<UploadSectionProps> = ({ onPapersLoaded, onCitationsLoaded, onMagicImport, onError }) => {
    const [magicText, setMagicText] = useState("");

    const handlePaperCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
        // ... (existing code) ...
        const file = e.target.files?.[0];
        if (!file) return;

        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                const validation = PaperArraySchema.safeParse(results.data);
                if (validation.success) {
                    onPapersLoaded(validation.data);
                } else {
                    console.error("Errores de validación:", validation.error);
                    onError(`El archivo de artículos tiene formato inválido. ${validation.error.issues[0].message}`);
                }
            },
            error: (error) => onError("Error al leer el archivo: " + error.message)
        });
    };

    const handleCitationCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
        // ... (existing code) ...
        const file = e.target.files?.[0];
        if (!file) return;

        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                const validation = CitationArraySchema.safeParse(results.data);
                if (validation.success) {
                    onCitationsLoaded(validation.data);
                } else {
                    console.error("Errores de validación:", validation.error);
                    onError(`El archivo de citas tiene formato inválido. ${validation.error.issues[0].message}`);
                }
            },
            error: (error) => onError("Error al leer el archivo: " + error.message)
        });
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 transition-all hover:shadow-md">
                    <h2 className="text-xl font-bold flex items-center gap-3 mb-4"><BookOpen className="text-blue-600" /> Artículos</h2>
                    <p className="text-sm text-slate-500 mb-4 dark:text-slate-400">Cargar listado de artículos (papers.csv)</p>
                    <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl cursor-pointer bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all group">
                        <FileUp className="w-10 h-10 mb-3 text-slate-400 group-hover:text-blue-500 transition-colors" />
                        <p className="text-sm text-slate-500 group-hover:text-blue-600">Click o arrastra papers.csv aquí</p>
                        <input type="file" className="hidden" accept=".csv" onChange={handlePaperCSV} />
                    </label>
                </div>

                <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 transition-all hover:shadow-md">
                    <h2 className="text-xl font-bold flex items-center gap-3 mb-4"><Users className="text-emerald-600" /> Citas</h2>
                    <p className="text-sm text-slate-500 mb-4 dark:text-slate-400">Cargar listado de citas (citations.csv)</p>
                    <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-xl cursor-pointer bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all group">
                        <FileUp className="w-10 h-10 mb-3 text-slate-400 group-hover:text-emerald-500 transition-colors" />
                        <p className="text-sm text-slate-500 group-hover:text-emerald-600">Click o arrastra citations.csv aquí</p>
                        <input type="file" className="hidden" accept=".csv" onChange={handleCitationCSV} />
                    </label>
                </div>
            </div>

            {/* MAGIC IMPORT SECTION */}
            <div className="bg-gradient-to-r from-violet-500/10 via-purple-500/10 to-fuchsia-500/10 p-8 rounded-2xl border border-purple-200 dark:border-purple-900/50 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Sparkles size={120} className="text-purple-600" />
                </div>

                <h2 className="text-xl font-bold flex items-center gap-3 mb-4 text-purple-900 dark:text-purple-100">
                    <Sparkles className="text-purple-600 animate-pulse" />
                    Importación Mágica con IA
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mb-4 max-w-2xl">
                    ¿Tienes una lista de bibliografía en un PDF o Word? Pégala aquí y nuestra
                    inteligencia artificial (Gemini) la convertirá automáticamente en datos estructurados.
                </p>

                <div className="flex flex-col gap-4">
                    <textarea
                        value={magicText}
                        onChange={(e) => setMagicText(e.target.value)}
                        placeholder="Ej: Malacara, D. (2018). Optical Shop Testing. John Wiley & Sons..."
                        className="w-full h-32 p-4 rounded-xl border border-purple-200 dark:border-purple-800 bg-white/50 dark:bg-black/20 focus:ring-2 focus:ring-purple-500 outline-none resize-none font-mono text-xs transition-all"
                    />
                    <button
                        onClick={() => onMagicImport(magicText)}
                        disabled={!magicText.trim()}
                        className="self-end bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-purple-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 flex items-center gap-2"
                    >
                        <Sparkles size={18} /> PROCESAR CON GEMINI
                    </button>
                </div>
            </div>
        </div>
    );
};
