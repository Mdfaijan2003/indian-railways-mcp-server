"use strict";
// src/tools/searchStation.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerSearchStation = registerSearchStation;
const zod_1 = require("zod");
const railwaysClient_js_1 = require("../api/railwaysClient.js");
function registerSearchStation(server) {
    server.tool("search_stations", "Search for railway stations by name or code.", {
        station_query: zod_1.z.string().describe("Station name or code"),
    }, async ({ station_query }) => {
        try {
            const result = await (0, railwaysClient_js_1.searchStation)(station_query);
            const stations = result?.data || [];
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
                .map((s, i) => `🚉 ${i + 1}. ${s.station_name} (${s.station_code})`)
                .join("\n");
            return {
                content: [
                    {
                        type: "text",
                        text: `🔎 Matching Stations:\n\n${formatted}`,
                    },
                ],
            };
        }
        catch (error) {
            const message = error instanceof Error ? error.message : "Unknown error";
            return {
                content: [
                    {
                        type: "text",
                        text: `❌ Failed to search stations: ${message}`,
                    },
                ],
            };
        }
    });
}
