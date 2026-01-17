
import { z } from 'zod';
import { PaperSchema, CitationSchema } from '../lib/validators';

export type Paper = z.infer<typeof PaperSchema>;
export type Citation = z.infer<typeof CitationSchema>;

export interface ProcessedData {
    paper: Paper;
    citations: Citation[];
}

export type ViewState = 'upload' | 'edit' | 'preview';
