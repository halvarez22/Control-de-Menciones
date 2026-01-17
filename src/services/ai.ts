
import { GoogleGenerativeAI } from "@google/generative-ai";
import { Paper, Citation } from "../types";

// Inicializar cliente Gemini
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

if (!API_KEY) {
    console.warn("Gemini API Key no encontrada en variables de entorno.");
}

const genAI = new GoogleGenerativeAI(API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

export interface AIService {
    parseRawTextToCitations(text: string): Promise<Citation[]>;
    normalizeAuthors(papers: Paper[]): Promise<Paper[]>;
    enrichCitationData(citation: Citation): Promise<Citation>;
}

export const geminiService: AIService = {

    // Caso de Uso 1: "Magic Import"
    parseRawTextToCitations: async (text: string): Promise<Citation[]> => {
        try {
            if (!API_KEY) throw new Error("API Key no configurada");

            const prompt = `
        Actúa como un bibliotecario experto meticuloso.
        Analiza el siguiente texto crudo que contiene referencias bibliográficas académicas.
        Tu tarea es extraer cada cita y estructurarla en formato JSON válido.
        
        Reglas estrictas:
        1. Devuelve SOLO un array JSON de objetos. Sin markdown, sin explicaciones.
        2. Cada objeto debe tener:
           - citation_id: genera un string aleatorio único (ej: "cit_xyz123")
           - cites_paper_id: usa "PENDING_MATCH" por ahora.
           - authors: Lista de autores completa.
           - year: Año de publicación (4 dígitos).
           - title: Título del trabajo citado.
           - source: Revista, Editorial, DOI o Fuente.
        3. Si falta algún dato, intenta inferirlo o usa "Desconocido".
        4. Limpia caracteres extraños.

        Texto a procesar:
        """
        ${text}
        """
      `;

            const result = await model.generateContent(prompt);
            const response = await result.response;
            let textResponse = response.text();

            // Limpieza básica de bloques de código markdown si la IA los incluye
            textResponse = textResponse.replace(/^```json/gm, '').replace(/^```/gm, '').trim();

            const parsed = JSON.parse(textResponse);
            return Array.isArray(parsed) ? parsed : [];

        } catch (error) {
            console.error("Error en Gemini Magic Import:", error);
            throw new Error("No se pudo procesar el texto con IA.");
        }
    },

    // Caso de Uso 2: Normalización y Limpieza
    normalizeAuthors: async (papers: Paper[]): Promise<Paper[]> => {
        // Implementación futura: Enviar lotes de autores para detectar duplicados semánticos
        return papers;
    },

    // Caso de Uso 3: Enriquecimiento
    enrichCitationData: async (citation: Citation): Promise<Citation> => {
        try {
            if (!API_KEY) throw new Error("API Key no configurada");

            const prompt = `
         Completa y corrige la siguiente cita académica en formato JSON.
         Si el título está incompleto, búscalo en tu base de conocimiento y complétalo.
         Mejora el formato de los autores.
         
         Cita actual: ${JSON.stringify(citation)}
         
         Devuelve solo el objeto JSON corregido.
       `;

            const result = await model.generateContent(prompt);
            const textResponse = result.response.text().replace(/^```json/gm, '').replace(/^```/gm, '').trim();
            return JSON.parse(textResponse);
        } catch (e) {
            console.error("Error enriching data", e);
            return citation;
        }
    }
};
