"use strict";
// src/tools/seatAvailability.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerSeatAvail = registerSeatAvail;
const zod_1 = require("zod");
const railwaysClient_1 = require("../api/railwaysClient");
function registerSeatAvail(server) {
    server.tool("seat_availability", "Check seat availability for a train on a given date and class.", {
        train_number: zod_1.z.string().describe("Train number e.g. 12345"),
        date: zod_1.z.string().describe("YYYY-MM-DD"),
        class_code: zod_1.z.string().describe("SL, 3A, 2A, 1A, CC, 2S"),
        from_station_code: zod_1.z.string().describe("NDLS"),
        to_station_code: zod_1.z.string().describe("BCT"),
        quota: zod_1.z.string().describe("GN, LD, HO, DF"),
    }, async ({ train_number, date, class_code, from_station_code, to_station_code, quota, }) => {
        try {
            const result = await (0, railwaysClient_1.checkSeatAvailability)(train_number, date, {
                class_code,
                from_station_code,
                quota,
                to_station_code,
            });
            const data = result.data;
            if (!data) {
                return {
                    content: [
                        {
                            type: "text",
                            text: "No seat availability data found.",
                        },
                    ],
                };
            }
            const availabilityText = data.availability?.length > 0
                ? data.availability
                    .map((a, i) => `📅 ${a.date} → ${a.status}`)
                    .join("\n")
                : "No availability data.";
            const formatted = `
🎟 Seat Availability

🚆 Train: ${data.train_name} (${data.train_number})
📍 Route: ${data.from_station} → ${data.to_station}
💺 Class: ${data.class_type}

${availabilityText}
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
                        text: `Failed to fetch seat availability: ${message}`,
                    },
                ],
            };
        }
    });
}
