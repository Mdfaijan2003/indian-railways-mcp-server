// src/tools/searchStation.ts

import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { searchStation } from "../api/railwaysClient.js";

// API response type
type StationAPI = {
  station_name: string;
  station_code: string;
};

export function registerSearchStation(server: McpServer) {
  server.tool(
    "search_stations",
    "Search for railway stations by name or code.",
    {
      station_query: z.string().describe("Station name or code"),
    },
    async ({ station_query }) => {
      try {
        const result = await searchStation(station_query);

        const stations: StationAPI[] = result?.data || [];

        if (stations.length === 0) {
          return {
            content: [
              {
                type: "text",
                text: `❌ No stations found for "${station_query}".`,
              },
            ],
          };
        }

        const formatted = stations
          .slice(0, 5)
          .map(
            (s, i) =>
              `🚉 ${i + 1}. ${s.station_name} (${s.station_code})`
          )
          .join("\n");

        return {
          content: [
            {
              type: "text",
              text: `🔎 Matching Stations:\n\n${formatted}`,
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
              text: `❌ Failed to search stations: ${message}`,
            },
          ],
        };
      }
    }
  );
}