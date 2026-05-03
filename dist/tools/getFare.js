"use strict";
// src/tools/getFare.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerGetFare = registerGetFare;
const zod_1 = require("zod");
const railwaysClient_1 = require("../api/railwaysClient");
function registerGetFare(server) {
    server.tool("get_fare", "Get fare details for a train between two stations.", {
        train_number: zod_1.z.string().describe("Train number e.g. 12345"),
        from_station_code: zod_1.z.string().describe("NDLS"),
        to_station_code: zod_1.z.string().describe("BCT"),
    }, async ({ train_number, from_station_code, to_station_code }) => {
        try {
            const result = await (0, railwaysClient_1.getFare)(train_number, from_station_code, to_station_code);
            const data = result.data;
            if (!data) {
                return {
                    content: [
                        {
                            type: "text",
                            text: "No fare details available.",
                        },
                    ],
                };
            }
            const fareText = data.fare?.length > 0
                ? data.fare
                    .map((f) => `💺 ${f.class_type}: ₹${f.fare}`)
                    .join("\n")
                : "No fare data available.";
            const formatted = `
💰 Fare Details

🚆 Train: ${data.train_name} (${data.train_number})
📍 Route: ${data.from_station} → ${data.to_station}

${fareText}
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
                        text: ` Failed to fetch fare: ${message}`,
                    },
                ],
            };
        }
    });
}
