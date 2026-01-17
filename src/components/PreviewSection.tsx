
import React from 'react';
import { Clock, Download } from 'lucide-react';
import { ProcessedData } from '../types';

interface PreviewSectionProps {
    processedData: ProcessedData[];
    reportYear: string;
    onDownload: () => void;
}

export const PreviewSection: React.FC<PreviewSectionProps> = ({ processedData, reportYear, onDownload }) => {
    let previewCounter = 1;

    if (processedData.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-slate-400 dark:text-slate-600 italic animate-in fade-in">
                <p>No hay datos procesados para mostrar.</p>
                <p className="text-sm">Carga archivos en la pestaña "Carga".</p>
            </div>
        );
    }

    return (
        <div className="bg-slate-200 dark:bg-slate-800 p-8 rounded-2xl animate-in zoom-in-95 duration-500 max-w-4xl mx-auto shadow-inner">
            <div className="p-16 font-serif text-[12pt] leading-[1.3] text-black bg-white shadow-2xl mx-auto min-h-[1000px] border border-slate-300">
                <div className="text-center mb-10">
                    <h2 className="font-bold text-[14pt] uppercase mb-1">Daniel Malacara Doblado</h2>
                    <h3 className="font-bold text-[14pt] uppercase">CITAS {reportYear}</h3>
                </div>

                <div className="space-y-10">
                    {processedData.map((item, idx) => (
                        <div key={item.paper.paper_id || idx} className="space-y-5">
                            <div className="text-justify font-normal">
                                {item.paper.authors} ({item.paper.year}). {item.paper.title}. {item.paper.source}.
                            </div>

                            <div className="space-y-4">
                                {item.citations.map((cite, cIdx) => (
                                    <div key={cite.citation_id || cIdx} className="flex items-start">
                                        <span className="w-10 flex-none font-normal">{previewCounter++}.</span>
                                        <div className="flex-1 text-justify">
                                            {cite.authors} ({cite.year}). {cite.title}. {cite.source}.
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mt-8 bg-blue-600 p-6 rounded-2xl flex justify-between items-center text-white shadow-xl shadow-blue-500/30">
                <div className="flex items-center gap-4">
                    <div className="bg-white/20 p-3 rounded-full">
                        <Clock size={24} />
                    </div>
                    <div>
                        <p className="font-black uppercase tracking-widest text-sm">Numeración Inteligente</p>
                        <p className="text-blue-100 text-xs">Se recalcula automáticamente.</p>
                    </div>
                </div>
                <button onClick={onDownload} className="bg-white text-blue-600 px-8 py-4 rounded-xl font-black shadow-lg hover:bg-slate-50 transition-all active:scale-95 flex items-center gap-2">
                    <Download size={24} /> DESCARGAR PDF
                </button>
            </div>
        </div>
    );
};
