import { z } from "zod";
import { checkSeatAvailability } from "../api/railwaysClient.js";
export function registerSeatAvail(server) {
    server.tool("seat_availability", "Check seat availability for a specific train, date, and class.", {
        train_number: z.string().describe("Train number e.g. 12345"),
        date: z.string().describe("YYYY-MM-DD"),
        class_code: z.string().describe("Class code e.g. SL, 3A, 2A, 1A, CC, 2S"),
        from_station_code: z.string().describe("From station code e.g. NDLS"),
        quota: z.string().describe("Quota code e.g. GN, LD, HO, DF"),
        to_station_code: z.string().describe("To station code e.g. BCT"),
    }, async ({ train_number, date, class_code, from_station_code, quota, to_station_code }) => {
        const result = await checkSeatAvailability(train_number, date, { class_code, from_station_code, quota, to_station_code });
        return {
            content: [{ type: "text", text: JSON.stringify(result, null, 2) }]
        };
    });
}
