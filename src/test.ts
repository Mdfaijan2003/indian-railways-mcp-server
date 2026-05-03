import { searchTrains } from "./api/railwaysClient";

async function test() {
  try {
    const data = await searchTrains("HWH", "NDLS", "2026-04-25");
    console.log(JSON.stringify(data, null, 2));
  } catch (err: any) {
    console.error("Test Error:", err.message);
  }
}

test();