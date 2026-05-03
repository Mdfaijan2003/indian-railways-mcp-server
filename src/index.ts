// src/index.ts

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  registerSearchTrains,
  registerSeatAvail,
  registerGetFare,
  registerPnrStatus,
  registerLiveStatus,
  registerSearchStation,

} from "./tools";



async function main() {
  const server = new McpServer({
    name: "indian-railways",
    version: "1.0.0",
  });

  registerSearchTrains(server);
  registerSeatAvail(server);
  registerGetFare(server);
  registerPnrStatus(server);
  registerLiveStatus(server);
  registerSearchStation(server);

  const transport = new StdioServerTransport();
  // const response = await server.connect(transport);
  await server.connect(transport);
  // console.error(response);
}

main().catch((err) => {
  console.error("Startup error:", err);
  process.exit(1);
});