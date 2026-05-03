"use strict";
// src/tools/pnrStatus.ts
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerPnrStatus = registerPnrStatus;
const zod_1 = require("zod");
const railwaysClient_1 = require("../api/railwaysClient");
function registerPnrStatus(server) {
    server.tool("pnr_status", "Check the PNR status of a train reservation.", {
        pnr_number: zod_1.z.string().describe("PNR number e.g. 1234567890"),
    }, async ({ pnr_number }) => {
        try {
            const result = await (0, railwaysClient_1.checkPnrStatus)(pnr_number);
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
            const passengersText = data.passengers?.length > 0
                ? data.passengers
                    .map((p, i) => ` Passenger ${i + 1}: ${p.current_status} (Booked: ${p.booking_status})`)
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
        }
        catch (error) {
            const message = error instanceof Error ? error.message : "Unknown error";
            return {
                content: [
                    {
                        type: "text",
                        text: ` Failed to fetch PNR status: ${message}`,
                    },
                ],
            };
        }
    });
}
