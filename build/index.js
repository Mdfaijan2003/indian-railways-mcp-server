// src/index.ts  ← clean and minimal
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { registerSearchTrains, 
// registerPnrStatus,
registerSeatAvail,
// registerLiveStatus,
 } from "./tools/index.js";
import dotenv from 'dotenv';
dotenv.config();
const RAPIDAPI_KEY = process.env.RAPIDAPI_KEY;
const RAPIDAPI_HOST = process.env.RAPIDAPI_HOST;
// Validate environment variables
if (!RAPIDAPI_KEY || !RAPIDAPI_HOST) {
    console.error("ERROR: RAPIDAPI_KEY and RAPIDAPI_HOST must be set in .env file");
    process.exit(1);
}
const server = new McpServer({
    name: "indian-railways",
    version: "1.0.0",
});
// Register all tools
registerSearchTrains(server);
// registerPnrStatus(server);
registerSeatAvail(server);
// registerLiveStatus(server);
const transport = new StdioServerTransport();
await server.connect(transport);
