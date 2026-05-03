"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const railwaysClient_1 = require("./api/railwaysClient");
async function test() {
    try {
        const data = await (0, railwaysClient_1.searchTrains)("HWH", "NDLS", "2026-04-25");
        console.log(JSON.stringify(data, null, 2));
    }
    catch (err) {
        console.error("Test Error:", err.message);
    }
}
test();
