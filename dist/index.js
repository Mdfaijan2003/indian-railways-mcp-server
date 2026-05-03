"use strict";
// src/index.ts
Object.defineProperty(exports, "__esModule", { value: true });
const mcp_js_1 = require("@modelcontextprotocol/sdk/server/mcp.js");
const stdio_js_1 = require("@modelcontextprotocol/sdk/server/stdio.js");
const tools_1 = require("./tools");
async function main() {
    const server = new mcp_js_1.McpServer({
        name: "indian-railways",
        version: "1.0.0",
    });
    (0, tools_1.registerSearchTrains)(server);
    (0, tools_1.registerSeatAvail)(server);
    (0, tools_1.registerGetFare)(server);
    (0, tools_1.registerPnrStatus)(server);
    (0, tools_1.registerLiveStatus)(server);
    (0, tools_1.registerSearchStation)(server);
    const transport = new stdio_js_1.StdioServerTransport();
    // const response = await server.connect(transport);
    await server.connect(transport);
    // console.error(response);
}
main().catch((err) => {
    console.error("Startup error:", err);
    process.exit(1);
});
