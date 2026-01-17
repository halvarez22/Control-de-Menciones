
import { z } from 'zod';

// Esquemas de validación estricta para asegurar la integridad de datos (SQA)

export const PaperSchema = z.object({
  paper_id: z.string().min(1, "El ID del artículo es requerido"),
  authors: z.string().min(1, "Los autores son requeridos"),
  year: z.string().regex(/^\d{4}$/, "El año debe ser un número de 4 dígitos"),
  title: z.string().min(1, "El título es requerido"),
  source: z.string().min(1, "La fuente/revista es requerida"),
});

export const CitationSchema = z.object({
  citation_id: z.string().min(1, "El ID de la cita es requerido"),
  cites_paper_id: z.string().min(1, "Debe especificar a qué artículo cita"),
  authors: z.string().min(1, "Los autores de la cita son requeridos"),
  year: z.string().regex(/^\d{4}$/, "El año debe ser un número de 4 dígitos"),
  title: z.string().min(1, "El título de la cita es requerido"),
  source: z.string().min(1, "La fuente de la cita es requerida"),
});

export type Paper = z.infer<typeof PaperSchema>;
export type Citation = z.infer<typeof CitationSchema>;

// Validación de Arrays para importación masiva
export const PaperArraySchema = z.array(PaperSchema);
export const CitationArraySchema = z.array(CitationSchema);
