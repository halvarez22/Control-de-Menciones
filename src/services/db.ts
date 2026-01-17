
import {
    collection,
    doc,
    getDocs,
    setDoc,
    deleteDoc,
    writeBatch,
    query,
    where
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Paper, Citation } from '../lib/validators';

export interface DataService {
    getPapers(): Promise<Paper[]>;
    savePaper(paper: Paper): Promise<void>;
    deletePaper(id: string): Promise<void>;

    getCitations(): Promise<Citation[]>;
    saveCitation(citation: Citation): Promise<void>;
    deleteCitation(id: string): Promise<void>;

    // Bulk operations (CSV import support)
    importPapers(papers: Paper[]): Promise<void>;
    importCitations(citations: Citation[]): Promise<void>;
    clearAll(): Promise<void>;
}

const BATCH_SIZE = 450; // Firestore limit is 500, playing safe

// Helper for batch operations
async function processBatch<T>(items: T[], operation: (batch: any, item: T) => void) {
    for (let i = 0; i < items.length; i += BATCH_SIZE) {
        const batch = writeBatch(db);
        const chunk = items.slice(i, i + BATCH_SIZE);
        chunk.forEach(item => operation(batch, item));
        await batch.commit();
    }
}

export const firebaseDataService: DataService = {
    getPapers: async () => {
        const snapshot = await getDocs(collection(db, 'papers'));
        return snapshot.docs.map(doc => doc.data() as Paper);
    },

    savePaper: async (paper: Paper) => {
        await setDoc(doc(db, 'papers', paper.paper_id), paper);
    },

    deletePaper: async (id: string) => {
        await deleteDoc(doc(db, 'papers', id));
    },

    getCitations: async () => {
        const snapshot = await getDocs(collection(db, 'citations'));
        return snapshot.docs.map(doc => doc.data() as Citation);
    },

    saveCitation: async (citation: Citation) => {
        await setDoc(doc(db, 'citations', citation.citation_id), citation);
    },

    deleteCitation: async (id: string) => {
        await deleteDoc(doc(db, 'citations', id));
    },

    importPapers: async (papers: Paper[]) => {
        await processBatch(papers, (batch, paper) => {
            const ref = doc(db, 'papers', paper.paper_id);
            batch.set(ref, paper);
        });
    },

    importCitations: async (citations: Citation[]) => {
        await processBatch(citations, (batch, citation) => {
            const ref = doc(db, 'citations', citation.citation_id);
            batch.set(ref, citation);
        });
    },

    clearAll: async () => {
        // Delete all papers
        const papersSnapshot = await getDocs(collection(db, 'papers'));
        await processBatch(papersSnapshot.docs, (batch, doc) => {
            batch.delete(doc.ref);
        });

        // Delete all citations
        const citationsSnapshot = await getDocs(collection(db, 'citations'));
        await processBatch(citationsSnapshot.docs, (batch, doc) => {
            batch.delete(doc.ref);
        });
    }
};
