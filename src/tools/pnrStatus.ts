// src/tools/pnrStatus.ts

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { checkPnrStatus } from "../api/railwaysClient";
import { PNRResponse } from "../types/index";

export function registerPnrStatus(server: McpServer) {
  server.tool(
    "pnr_status",
    "Check the PNR status of a train reservation.",
    {
      pnr_number: z.string().describe("PNR number e.g. 1234567890"),
    },
    async ({ pnr_number }) => {
      try {
        const result: PNRResponse = await checkPnrStatus(pnr_number);
        const data = result.data;

        if (!data) {
          return {
            content: [
              {
                type: "text",
                text: " No PNR data found.",
              },
            ],
          };
        }

        // ✅ Format passengers
        const passengersText =
          data.passengers?.length > 0
            ? data.passengers
              .map(
                (p, i) =>
                  ` Passenger ${i + 1}: ${p.current_status} (Booked: ${p.booking_status})`
              )
              .join("\n")
            : "No passenger data available.";

        // ✅ Final formatted output
        const formatted = `
🎫 PNR Status

🚆 Train: ${data.train_name} (${data.train_number})
📍 Route: ${data.from_station} → ${data.to_station}
📅 Journey Date: ${data.journey_date}

${passengersText}
`;

        return {
          content: [
            {
              type: "text",
              text: formatted.trim(),
            },
          ],
        };
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : "Unknown error";

        return {
          content: [
            {
              type: "text",
              text: ` Failed to fetch PNR status: ${message}`,
            },
          ],
        };
      }
    }
  );
}