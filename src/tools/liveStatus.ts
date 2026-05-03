// src/tools/liveStatus.ts

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { getLiveStatus } from "../api/railwaysClient";
import { LiveStatusResponse } from "../types/index";

export function registerLiveStatus(server: McpServer) {
  server.tool(
    "live_status",
    "Check live running status of a train.",
    {
      train_number: z.string().describe("Train number e.g. 12345"),
      start_day: z.string().describe("Start day (YYYY-MM-DD or 0/1/2...)"),
    },
    async ({ train_number, start_day }) => {
      try {
        const result: LiveStatusResponse = await getLiveStatus(
          train_number,
          start_day
        );

        const data = result.data;

        if (!data) {
          return {
            content: [
              {
                type: "text",
                text: " No live status found.",
              },
            ],
          };
        }

        const routePreview = data.route
          ?.slice(0, 5)
          .map(
            (s, i) =>
              `${i + 1}. ${s.station_name} (${s.arrival_time} / ${s.departure_time})`
          )
          .join("\n");

        const formatted = `
🚆 Live Train Status

Train: ${data.train_name} (${data.train_number})
📍 Current Location: ${data.current_station_name}
⏱ Delay: ${data.delay} min

📌 Upcoming Stations:
${routePreview}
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
              text: `Failed to fetch live status: ${message}`,
            },
          ],
        };
      }
    }
  );
}