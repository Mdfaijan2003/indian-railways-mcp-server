export {};
// import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
// import { z } from "zod";
// import { railwaysClient } from "../api/railwaysClient.js";
// export function registerLiveStatus(server: McpServer) {
//   server.tool(
//     "live_status",
//     "Check the live status of a specific train on a given date.",
//     {
//       train_number: z.string().describe("Train number e.g. 12345"),
//       date: z.string().describe("YYYY-MM-DD"),
//     },
//     async ({ train_number, date }) => {
//       const result = await railwaysClient.checkLiveStatus(train_number, date);
//       return {
//         content: [{ type: "text", text: JSON.stringify(result, null, 2) }]
//       };
//     }
//   );
// }
