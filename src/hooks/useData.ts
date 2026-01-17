
import { useState, useMemo, useEffect } from 'react';
import { Paper, Citation, ProcessedData } from '../types';
import { firebaseDataService } from '../services/db';

export const useData = () => {
    const [papers, setPapers] = useState<Paper[]>([]);
    const [citations, setCitations] = useState<Citation[]>([]);
    const [toast, setToast] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    const showToast = (message: string) => {
        setToast(message);
        setTimeout(() => setToast(null), 3000);
    };

    // Carga inicial de datos desde Firebase
    useEffect(() => {
        const loadData = async () => {
            try {
                setIsLoading(true);
                const [loadedPapers, loadedCitations] = await Promise.all([
                    firebaseDataService.getPapers(),
                    firebaseDataService.getCitations()
                ]);
                setPapers(loadedPapers);
                setCitations(loadedCitations);
            } catch (error) {
                console.error("Error loading data:", error);
                showToast("Error al cargar datos del servidor");
            } finally {
                setIsLoading(false);
            }
        };
        loadData();
    }, []);

    const processedData = useMemo<ProcessedData[]>(() => {
        return papers.map(paper => ({
            paper,
            citations: citations.filter(c => c.cites_paper_id === paper.paper_id)
        }));
    }, [papers, citations]);

    const addPaper = async () => {
        const newId = `paper_${Date.now()}`;
        const newPaper: Paper = {
            paper_id: newId,
            authors: "Nuevo Autor",
            year: new Date().getFullYear().toString(),
            title: "Nuevo Artículo Publicado",
            source: "Revista de Óptica"
        };

        // Optimistic Update
        setPapers(prev => [...prev, newPaper]);
        try {
            await firebaseDataService.savePaper(newPaper);
            showToast('Nuevo artículo guardado en nube');
        } catch (error) {
            console.error(error);
            showToast('Error al guardar en nube');
            // Rollback logic could go here
        }
    };

    const updatePaper = async (paperId: string, field: keyof Paper, value: string) => {
        const paperToUpdate = papers.find(p => p.paper_id === paperId);
        if (!paperToUpdate) return;

        const updatedPaper = { ...paperToUpdate, [field]: value };

        setPapers(prev => prev.map(p => p.paper_id === paperId ? updatedPaper : p));

        // Debounce this in production, but for now direct save
        try {
            await firebaseDataService.savePaper(updatedPaper);
        } catch (error) {
            console.error("Error updating paper", error);
        }
    };

    const deletePaper = async (paperId: string) => {
        if (confirm("¿Eliminar este artículo y todas sus citas relacionadas?")) {
            const remainingPapers = papers.filter(p => p.paper_id !== paperId);
            const remainingCitations = citations.filter(c => c.cites_paper_id !== paperId);

            setPapers(remainingPapers);
            setCitations(remainingCitations);

            try {
                await firebaseDataService.deletePaper(paperId);
                // Also delete related citations from DB
                const citationsToDelete = citations.filter(c => c.cites_paper_id === paperId);
                await Promise.all(citationsToDelete.map(c => firebaseDataService.deleteCitation(c.citation_id)));

                showToast('Artículo eliminado de la nube');
            } catch (error) {
                showToast('Error al eliminar de la nube');
            }
        }
    };

    const addCitation = async (paperId: string) => {
        const newId = `cit_${Date.now()}`;
        const newCitation: Citation = {
            citation_id: newId,
            cites_paper_id: paperId,
            authors: "Nuevo Autor",
            year: new Date().getFullYear().toString(),
            title: "Título de la Cita",
            source: "Fuente de la Revista/Libro"
        };

        setCitations(prev => [...prev, newCitation]);

        try {
            await firebaseDataService.saveCitation(newCitation);
            showToast('Nueva cita guardada');
        } catch (error) {
            showToast('Error al guardar cita');
        }
    };

    const updateCitation = async (citationId: string, field: keyof Citation, value: string) => {
        const citationToUpdate = citations.find(c => c.citation_id === citationId);
        if (!citationToUpdate) return;

        const updatedCitation = { ...citationToUpdate, [field]: value };
        setCitations(prev => prev.map(c => c.citation_id === citationId ? updatedCitation : c));

        try {
            await firebaseDataService.saveCitation(updatedCitation);
        } catch (error) {
            console.error("Error updating citation", error);
        }
    };

    const deleteCitation = async (citationId: string) => {
        if (confirm("¿Eliminar esta cita?")) {
            setCitations(prev => prev.filter(c => c.citation_id !== citationId));
            try {
                await firebaseDataService.deleteCitation(citationId);
                showToast('Cita eliminada');
            } catch (error) {
                showToast('Error al eliminar cita');
            }
        }
    };

    const clearData = async () => {
        if (confirm("¿Está seguro de que desea limpiar todos los datos de la nube? Esta acción no se puede deshacer.")) {
            setPapers([]);
            setCitations([]);
            try {
                await firebaseDataService.clearAll();
                showToast('Base de datos limpiada');
            } catch (error) {
                showToast('Error al limpiar base de datos');
            }
        }
    };

    // Bulk Import Handlers
    const handlePapersLoaded = async (newPapers: Paper[]) => {
        try {
            // Merge with existing or replace? Let's append/update
            // For simplicity in this robust app, we might want to check for duplicates, 
            // but "saving" correctly is key.
            setPapers(prev => {
                // Simple merge preventing ID collision if using same CSV
                const map = new Map(prev.map(p => [p.paper_id, p]));
                newPapers.forEach(p => map.set(p.paper_id, p));
                return Array.from(map.values());
            });

            showToast('Sincronizando papers con la nube...');
            await firebaseDataService.importPapers(newPapers);
            showToast('Carga masiva completada');
        } catch (error) {
            showToast('Error en la importación masiva');
        }
    };

    const handleCitationsLoaded = async (newCitations: Citation[]) => {
        try {
            setCitations(prev => {
                const map = new Map(prev.map(c => [c.citation_id, c]));
                newCitations.forEach(c => map.set(c.citation_id, c));
                return Array.from(map.values());
            });

            showToast('Sincronizando citas con la nube...');
            await firebaseDataService.importCitations(newCitations);
            showToast('Carga masiva completada');
        } catch (error) {
            showToast('Error en la importación masiva');
        }
    };

    const magicImportCitations = async (rawText: string) => {
        try {
            showToast('Procesando con Gemini AI...');
            setIsLoading(true);

            // Importación dinámica para evitar circular deps
            const { geminiService } = await import('../services/ai');
            const aiCitations = await geminiService.parseRawTextToCitations(rawText);

            if (aiCitations.length === 0) {
                showToast('La IA no encontró citas válidas en el texto.');
                return;
            }

            await handleCitationsLoaded(aiCitations);
            showToast(`¡Magia! ${aiCitations.length} citas extraídas y guardadas.`);
        } catch (error) {
            console.error(error);
            showToast('Error en el procesamiento de IA.');
        } finally {
            setIsLoading(false);
        }
    };

    return {
        papers,
        setPapers,
        citations,
        setCitations,
        processedData,
        toast,
        isLoading,
        showToast,
        addPaper,
        updatePaper,
        deletePaper,
        addCitation,
        updateCitation,
        deleteCitation,
        clearData,
        handlePapersLoaded,
        handleCitationsLoaded,
        magicImportCitations
    };
};
