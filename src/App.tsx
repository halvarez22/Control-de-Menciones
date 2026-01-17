
import React, { useState, useEffect } from 'react';
import { FileUp, Edit3, FileText, Loader2 } from 'lucide-react';
import { Header } from './components/Header';
import { UploadSection } from './components/UploadSection';
import { ManagementSection } from './components/ManagementSection';
import { PreviewSection } from './components/PreviewSection';
import { Toast } from './components/ui/Toast';
import { useData } from './hooks/useData';
import { generateCitationsPDF } from './services/pdfGenerator';
import { ViewState } from './types';

const App: React.FC = () => {
  const {
    processedData, toast, showToast,
    handlePapersLoaded, handleCitationsLoaded,
    addPaper, updatePaper, deletePaper,
    addCitation, updateCitation, deleteCitation,
    clearData,
    isLoading,
    magicImportCitations
  } = useData();

  const [reportYear, setReportYear] = useState(new Date().getFullYear().toString());
  const [activeTab, setActiveTab] = useState<ViewState>('upload');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Si hay datos cargados, mover a vista de edición automáticamente (UX)
  useEffect(() => {
    if (!isLoading && processedData.length > 0 && activeTab === 'upload') {
      setActiveTab('edit');
    }
  }, [isLoading, processedData.length]);

  const handleDownload = () => {
    if (processedData.length === 0) {
      alert("Por favor, cargue al menos el archivo de artículos (papers.csv)");
      return;
    }
    generateCitationsPDF(processedData, reportYear);
  };

  const navItems = [
    { id: 'upload', label: 'Carga / Sincronización', icon: FileUp },
    { id: 'edit', label: 'Gestión BD', icon: Edit3 },
    { id: 'preview', label: 'Reporte PDF', icon: FileText },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white transition-colors">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="animate-spin text-blue-600" size={48} />
          <p className="font-semibold text-lg animate-pulse">Conectando con Invernube...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen pb-12 transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'}`}>
      <Toast message={toast} />

      <Header
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        reportYear={reportYear}
        setReportYear={setReportYear}
        onGenerate={handleDownload}
      />

      <main className="max-w-6xl mx-auto px-4 mt-10">
        <div className="flex gap-2 mb-8 border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
          {navItems.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as ViewState)}
              className={`px-6 py-3 font-semibold transition-all border-b-2 flex items-center gap-2 whitespace-nowrap ${activeTab === tab.id ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'upload' && (
          <UploadSection
            onPapersLoaded={handlePapersLoaded}
            onCitationsLoaded={handleCitationsLoaded}
            onMagicImport={magicImportCitations}
            onError={(msg) => showToast(msg)}
          />
        )}

        {activeTab === 'edit' && (
          <ManagementSection
            processedData={processedData}
            onAddPaper={addPaper}
            onUpdatePaper={updatePaper}
            onDeletePaper={deletePaper}
            onAddCitation={addCitation}
            onUpdateCitation={updateCitation}
            onDeleteCitation={deleteCitation}
            onClearAll={clearData}
          />
        )}

        {activeTab === 'preview' && (
          <PreviewSection
            processedData={processedData}
            reportYear={reportYear}
            onDownload={handleDownload}
          />
        )}
      </main>

      <footer className="mt-20 text-center opacity-50 text-xs">
        <p>&copy; {new Date().getFullYear()} CIO - Gestión de Citas Académicas Dr. Daniel Malacara Doblado</p>
      </footer>
    </div>
  );
};

export default App;
