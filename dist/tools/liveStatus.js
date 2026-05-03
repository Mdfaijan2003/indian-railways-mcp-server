"use strict";
// src/tools/liveStatus.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerLiveStatus = registerLiveStatus;
const zod_1 = require("zod");
const railwaysClient_1 = require("../api/railwaysClient");
function registerLiveStatus(server) {
    server.tool("live_status", "Check live running status of a train.", {
        train_number: zod_1.z.string().describe("Train number e.g. 12345"),
        start_day: zod_1.z.string().describe("Start day (YYYY-MM-DD or 0/1/2...)"),
    }, async ({ train_number, start_day }) => {
        try {
            const result = await (0, railwaysClient_1.getLiveStatus)(train_number, start_day);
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
                .map((s, i) => `${i + 1}. ${s.station_name} (${s.arrival_time} / ${s.departure_time})`)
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
        }
        catch (error) {
            const message = error instanceof Error ? error.message : "Unknown error";
            return {
                content: [
                    {
                        type: "text",
                        text: `Failed to fetch live status: ${message}`,
                    },
                ],
            };
        }
    });
}
