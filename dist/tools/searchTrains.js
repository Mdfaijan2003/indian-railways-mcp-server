"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.registerSearchTrains = registerSearchTrains;
const zod_1 = require("zod");
const railwaysClient_1 = require("../api/railwaysClient");
const stationList_1 = require("../resources/stationList");
const formatTrainList_1 = __importDefault(require("../utils/formatTrainList"));
function registerSearchTrains(server) {
    server.tool("search_trains", "Search for trains between two stations on a given date.", {
        from_station: zod_1.z.string().describe("Station name or code"),
        to_station: zod_1.z.string().describe("Station name or code"),
        date: zod_1.z.string().describe("YYYY-MM-DD"),
    }, async ({ from_station, to_station, date }) => {
        try {
            const fromCode = (0, stationList_1.getStationCode)(from_station);
            const toCode = (0, stationList_1.getStationCode)(to_station);
            const result = await (0, railwaysClient_1.searchTrains)(fromCode, toCode, date);
            const formatted = (0, formatTrainList_1.default)(result);
            return {
                content: [
                    {
                        type: "text",
                        text: formatted,
                    },
                ],
            };
        }
        catch (error) {
            return {
                content: [
                    {
                        type: "text",
                        text: ` Failed to fetch trains: ${error.message}`,
                    },
                ],
            };
        }
    });
}
