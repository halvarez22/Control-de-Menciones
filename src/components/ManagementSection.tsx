
import React from 'react';
import { Trash2, Plus, Users } from 'lucide-react';
import { Paper, Citation, ProcessedData } from '../types';

interface ManagementSectionProps {
    processedData: ProcessedData[];
    onAddPaper: () => void;
    onUpdatePaper: (id: string, field: keyof Paper, value: string) => void;
    onDeletePaper: (id: string) => void;
    onAddCitation: (paperId: string) => void;
    onUpdateCitation: (id: string, field: keyof Citation, value: string) => void;
    onDeleteCitation: (id: string) => void;
    onClearAll: () => void;
}

export const ManagementSection: React.FC<ManagementSectionProps> = ({
    processedData, onAddPaper, onUpdatePaper, onDeletePaper,
    onAddCitation, onUpdateCitation, onDeleteCitation, onClearAll
}) => {
    const paperInputClass = "w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-3 py-1.5 text-sm dark:text-white transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none";
    const citationInputClass = "w-full bg-transparent border-b border-slate-100 dark:border-slate-800 focus:border-emerald-500 focus:bg-emerald-50/30 dark:focus:bg-emerald-900/10 focus:caret-emerald-600 outline-none text-sm py-1 px-1 transition-all duration-200 dark:text-slate-200";

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
                <h2 className="text-lg font-bold">Gestión de Bibliografía</h2>
                <div className="flex gap-4">
                    <button onClick={onClearAll} className="text-red-500 hover:text-red-600 flex items-center gap-2 font-bold px-4 py-2 border border-red-200 dark:border-red-900/30 rounded-lg">
                        <Trash2 size={18} /> Limpiar Todo
                    </button>
                    <button onClick={onAddPaper} className="bg-blue-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 font-bold hover:bg-blue-700 shadow-lg shadow-blue-500/20 transition-all">
                        <Plus size={18} /> Nuevo Artículo
                    </button>
                </div>
            </div>

            <div className="space-y-8">
                {processedData.length === 0 ? (
                    <div className="text-center py-20 text-slate-400 dark:text-slate-600 font-sans italic">No hay artículos cargados.</div>
                ) : (
                    processedData.map((item) => (
                        <div key={item.paper.paper_id} className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
                            <div className="bg-slate-50 dark:bg-slate-800/50 p-6 grid grid-cols-1 md:grid-cols-4 gap-4 border-b border-slate-200 dark:border-slate-800">
                                <div className="md:col-span-2">
                                    <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase block mb-1">Autor(es) del Artículo</label>
                                    <input type="text" value={item.paper.authors} onChange={(e) => onUpdatePaper(item.paper.paper_id, 'authors', e.target.value)} className={`${paperInputClass} font-bold`} />
                                </div>
                                <div>
                                    <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase block mb-1">Año</label>
                                    <input type="text" value={item.paper.year} onChange={(e) => onUpdatePaper(item.paper.paper_id, 'year', e.target.value)} className={paperInputClass} />
                                </div>
                                <div className="flex items-center justify-end">
                                    <button onClick={() => onDeletePaper(item.paper.paper_id)} className="text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 p-2 rounded-full transition-colors"><Trash2 size={20} /></button>
                                </div>
                                <div className="md:col-span-4 mt-2">
                                    <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase block mb-1">Título de la Publicación</label>
                                    <input type="text" value={item.paper.title} onChange={(e) => onUpdatePaper(item.paper.paper_id, 'title', e.target.value)} className={`${paperInputClass} mb-3 font-medium`} />
                                    <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase block mb-1">Fuente / Revista / Editorial</label>
                                    <input type="text" value={item.paper.source} onChange={(e) => onUpdatePaper(item.paper.paper_id, 'source', e.target.value)} className={paperInputClass} />
                                </div>
                            </div>

                            <div className="p-6 space-y-4">
                                <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-800/30 p-3 rounded-lg border border-slate-100 dark:border-slate-800">
                                    <div className="flex items-center gap-3">
                                        <Users size={18} className="text-emerald-500" />
                                        <span className="text-xs font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">Citas Registradas ({item.citations.length})</span>
                                    </div>
                                    <button
                                        onClick={() => onAddCitation(item.paper.paper_id)}
                                        className="text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-full flex items-center gap-2 shadow-sm transition-all active:scale-95"
                                    >
                                        <Plus size={14} /> AGREGAR CITA MANUAL
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    {item.citations.map((cite, index) => (
                                        <div key={cite.citation_id} className="flex gap-4 p-4 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-xl group hover:border-emerald-200 dark:hover:border-emerald-900 transition-all">
                                            <span className="text-slate-300 dark:text-slate-700 font-black text-sm">{index + 1}</span>
                                            <div className="flex-1 grid grid-cols-1 md:grid-cols-6 gap-3">
                                                <div className="md:col-span-2">
                                                    <input type="text" value={cite.authors} onChange={(e) => onUpdateCitation(cite.citation_id, 'authors', e.target.value)} className={citationInputClass} placeholder="Autor de la cita" />
                                                </div>
                                                <div className="md:col-span-1">
                                                    <input type="text" value={cite.year} onChange={(e) => onUpdateCitation(cite.citation_id, 'year', e.target.value)} className={citationInputClass} placeholder="Año" />
                                                </div>
                                                <div className="md:col-span-3">
                                                    <input type="text" value={cite.title} onChange={(e) => onUpdateCitation(cite.citation_id, 'title', e.target.value)} className={`${citationInputClass} italic`} placeholder="Título que cita" />
                                                </div>
                                                <div className="md:col-span-5">
                                                    <input type="text" value={cite.source} onChange={(e) => onUpdateCitation(cite.citation_id, 'source', e.target.value)} className={`${citationInputClass} text-xs`} placeholder="Revista / Editorial / DOI" />
                                                </div>
                                                <div className="flex items-end justify-end">
                                                    <button onClick={() => onDeleteCitation(cite.citation_id)} className="text-slate-300 dark:text-slate-700 hover:text-red-500 transition-colors p-1"><Trash2 size={16} /></button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
