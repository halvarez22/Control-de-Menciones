
import { jsPDF } from 'jspdf';
import { ProcessedData } from '../types';

export const generateCitationsPDF = (data: ProcessedData[], reportYear: string) => {
  const doc = new jsPDF({
    unit: 'mm',
    format: 'a4',
  });

  const MARGIN = 25.4; // 1 pulgada
  const PAGE_WIDTH = 210;
  const CONTENT_WIDTH = PAGE_WIDTH - (MARGIN * 2);
  let currentY = MARGIN;

  const checkPageBreak = (neededHeight: number) => {
    if (currentY + neededHeight > 297 - MARGIN) {
      doc.addPage();
      currentY = MARGIN;
      doc.setFont('times', 'normal'); // Reset font on new page
      return true;
    }
    return false;
  };

  // Header - Centrado y Negritas
  doc.setFont('times', 'bold');
  doc.setFontSize(14);
  doc.text('Daniel Malacara Doblado', PAGE_WIDTH / 2, currentY, { align: 'center' });
  currentY += 7;
  doc.text(`CITAS ${reportYear}`, PAGE_WIDTH / 2, currentY, { align: 'center' });
  currentY += 15;

  let globalCitationCounter = 1;

  data.forEach((item) => {
    const { paper, citations } = item;

    // Formato del Artículo: Texto normal, sin numeración
    // Según el PDF, los autores a veces van en negritas o todo el bloque es normal. 
    // Usaremos normal para el bloque para que las citas numeradas resalten.
    doc.setFont('times', 'normal');
    doc.setFontSize(12);
    
    const paperText = `${paper.authors} (${paper.year}). ${paper.title}. ${paper.source}.`;
    const paperLines = doc.splitTextToSize(paperText, CONTENT_WIDTH);
    const paperHeight = paperLines.length * 6;
    
    checkPageBreak(paperHeight + 10);
    doc.text(paperLines, MARGIN, currentY);
    currentY += paperHeight + 4; // Espacio antes de las citas

    // Citas: Numeradas globalmente
    citations.forEach((cite) => {
      const citePrefix = `${globalCitationCounter}. `;
      const citeBody = `${cite.authors} (${cite.year}). ${cite.title}. ${cite.source}.`;
      
      // Calculamos el espacio para el número y el cuerpo
      const prefixWidth = doc.getTextWidth(citePrefix);
      const citeLines = doc.splitTextToSize(citeBody, CONTENT_WIDTH - prefixWidth);
      const citeHeight = citeLines.length * 6;

      checkPageBreak(citeHeight + 4);
      
      // Dibujar número
      doc.setFont('times', 'normal');
      doc.text(citePrefix, MARGIN, currentY);
      
      // Dibujar cuerpo de la cita con sangría tras el número
      doc.text(citeLines, MARGIN + prefixWidth, currentY);
      
      currentY += citeHeight + 2;
      globalCitationCounter++;
    });

    currentY += 8; // Espacio notable entre secciones de artículos
  });

  doc.save(`Daniel_Malacara_Doblado_CITAS_${reportYear}.pdf`);
};
