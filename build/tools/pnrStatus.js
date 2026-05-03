// import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
// import { z } from "zod";
// import { railwaysClient } from "../api/railwaysClient.js";
export {};
// export function registerPnrStatus(server: McpServer) {
//   server.tool(
//     "pnr_status",
//     "Check the PNR status of a train reservation.",
//     {
//       pnr_number: z.string().describe("PNR number e.g. 1234567890"),
//     },
//     async ({ pnr_number }) => {
//       const response = await railwaysClient.checkPnrStatus(pnr_number);
//       return {
//         content: [{ type: "text", text: JSON.stringify(response, null, 2) }]
//       };
//     }
//   )
// }
