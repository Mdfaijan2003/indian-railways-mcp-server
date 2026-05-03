import { z } from "zod";
import { searchTrains } from "../api/railwaysClient.js";
// import { railwaysClient } from "../api/railwaysClient.js";
import formatTrainList from "../utils/formatTrainList.js";
export function registerSearchTrains(server) {
    server.tool("search_trains", "Search for trains between two stations on a given date.", {
        from_station: z.string().describe("Station code e.g. NDLS"),
        to_station: z.string().describe("Station code e.g. BCT"),
        date: z.string().describe("YYYY-MM-DD"),
    }, async ({ from_station, to_station, date }) => {
        try {
            const result = await searchTrains(from_station, to_station, date);
            const formatted = formatTrainList(result);
            return {
                content: [
                    {
                        type: "text",
                        text: JSON.stringify(result, null, 2),
                    },
                ],
            };
        }
        catch (error) {
            return {
                content: [
                    {
                        type: "text",
                        text: `Failed to fetch trains: ${error.message}`,
                    },
                ],
            };
        }
    });
}
