
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
    CallToolRequestSchema,
    ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { z } from "zod";
import admin from "firebase-admin";
import { readFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

// --- 1. Firebase Admin Initialization ---

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load Service Account Key
const serviceAccountPath = join(__dirname, "service-account.json");
const serviceAccount = JSON.parse(readFileSync(serviceAccountPath, "utf-8"));

if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        // databaseURL: "https://control-de-meciones.firebaseio.com" // Not strictly needed for Firestore
    });
}

const db = admin.firestore();

// --- 2. MCP Server Setup ---

const server = new Server(
    {
        name: "menciones-cio-server",
        version: "1.0.0",
    },
    {
        capabilities: {
            tools: {},
        },
    }
);

// --- 3. Tool Definitions ---

server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            {
                name: "search_papers",
                description: "Search for papers in the academic database by author or title keywords.",
                inputSchema: {
                    type: "object",
                    properties: {
                        query: {
                            type: "string",
                            description: "Search keyword (author name or title fragment)",
                        },
                    },
                    required: ["query"],
                },
            },
            {
                name: "add_citation_analysis",
                description: "Add an analysis or note to a specific citation (example of mutation).",
                inputSchema: {
                    type: "object",
                    properties: {
                        citation_id: {
                            type: "string",
                            description: "The ID of the citation to update",
                        },
                        note: {
                            type: "string",
                            description: "The analysis note to append",
                        },
                    },
                    required: ["citation_id", "note"],
                },
            },
        ],
    };
});

// --- 4. Tool Implementation ---

server.setRequestHandler(CallToolRequestSchema, async (request) => {
    switch (request.params.name) {
        case "search_papers": {
            const { query } = request.params.arguments as { query: string };
            const qLower = query.toLowerCase();

            // Note: Firestore doesn't support native full-text search easily without extensions (Algolia/Typesense).
            // For this MCP demo, we'll fetch all (assuming small dataset) and filter in memory, 
            // or do a simple prefix search if possible. 
            // STRICT ENGINEERING: Fetching all is bad for scale, but acceptable for this <1000 items app.

            const papersSnap = await db.collection("papers").get();
            const results = papersSnap.docs
                .map(doc => doc.data())
                .filter((p: any) =>
                    p.title?.toLowerCase().includes(qLower) ||
                    p.authors?.toLowerCase().includes(qLower)
                );

            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify(results, null, 2),
                    },
                ],
            };
        }

        case "add_citation_analysis": {
            const { citation_id, note } = request.params.arguments as { citation_id: string, note: string };

            const ref = db.collection("citations").doc(citation_id);
            await ref.update({
                ai_analysis: note,
                last_updated: new Date().toISOString()
            });

            return {
                content: [{ type: "text", text: `Citation ${citation_id} updated successfully with analysis.` }]
            };
        }

        default:
            throw new Error("Unknown tool");
    }
});

// --- 5. Start Server ---

const transport = new StdioServerTransport();
await server.connect(transport);
