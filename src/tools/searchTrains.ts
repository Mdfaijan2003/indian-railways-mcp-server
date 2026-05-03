// src/tools/searchTrains.ts
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { searchTrains } from "../api/railwaysClient";
import { getStationCode } from "../resources/stationList";
import formatTrainList from "../utils/formatTrainList";


export function registerSearchTrains(server: McpServer) {
  server.tool(
    "search_trains",
    "Search for trains between two stations on a given date.",
    {
      from_station: z.string().describe("Station name or code"),
      to_station: z.string().describe("Station name or code"),
      date: z.string().describe("YYYY-MM-DD"),
    },
    async ({ from_station, to_station, date }) => {
      try {

        const fromCode = getStationCode(from_station);
        const toCode = getStationCode(to_station);

        const result = await searchTrains(fromCode, toCode, date);

        const formatted = formatTrainList(result);

        return {
          content: [
            {
              type: "text",
              text: formatted,
            },
          ],
        };
      } catch (error: any) {
        return {
          content: [
            {
              type: "text",
              text: ` Failed to fetch trains: ${error.message}`,
            },
          ],
        };
      }
    }
  );
}