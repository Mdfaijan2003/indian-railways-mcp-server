export default function formatTrainList(data: any) {
  if (!data || !data.data || data.data.length === 0) {
    return "❌ No trains found.";
  }

  return data.data
    .slice(0, 5)
    .map((train: any, index: number) => {
      return `
🚆 ${index + 1}. ${train.train_name} (${train.train_number})
📍 From: ${train.from_station_name} → ${train.to_station_name}
🕒 Departure: ${train.departure_time} | Arrival: ${train.arrival_time}
📅 Runs: ${train.run_days}
----------------------------------`;
    })
    .join("\n");
}