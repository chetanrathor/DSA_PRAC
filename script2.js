const fs = require("fs");

// Load JSON file
const data = JSON.parse(fs.readFileSync("tr.json", "utf8"));

// Group by Train No
const grouped = {};
for (const row of data) {
  const trainNo = row["Train No"];
  if (!grouped[trainNo]) {
    grouped[trainNo] = {
      train_id: trainNo,
      train_name: row["Train Name"],
      source_code: row["Source Station"],
      source_name: row["Source Station Name"],
      destination_code: row["Destination Station"],
      destination_name: row["Destination Station Name"],
      stops: [],
    };
  }

  grouped[trainNo].stops.push({
    stop_order: row["SEQ"],
    stop_code: row["Station Code"],
    stop_name: row["Station Name"],
    arrival_time: row["Arrival time"] === "00:00:00" ? null : row["Arrival time"],
    departure_time: row["Departure Time"] === "00:00:00" ? null : row["Departure Time"],
    halt: null, // you can calculate if needed
    platform: null,
  });
}

const result = Object.values(grouped);

// Save grouped JSON
fs.writeFileSync("grouped.json", JSON.stringify(result, null, 2));

console.log("Grouped JSON generated: grouped.json");


// Build SQL
let trainInserts = "";
let stopInserts = "";

for (const trainNo in grouped) {
  const t = grouped[trainNo];

  trainInserts += `INSERT INTO trains (train_number, name, source, destination)
  VALUES ('${t.train_id}', '${esc(t.train_name)}', '${esc(t.source_code)}', '${esc(t.destination_code)}');\n`;

  for (const s of t.stops) {
    let arrivalTime = ['NA',null].includes(s.arrival_time) ? `NULL` : (`'${s.arrival_time}'`|| 'NULL')
    let departureTime = ['NA',null].includes(s.departure_time) ? `NULL` : (`'${s.departure_time}'` || 'NULL')
    stopInserts += `INSERT INTO stops (stop_order, stop_code, stop_name, arrival_time, departure_time, halt, platform, train_id)
VALUES (${s.stop_order}, '${esc(s.stop_code)}', '${esc(s.stop_name)}', ${arrivalTime}, ${departureTime}, ${s.halt ? `'${s.halt}'` : "NULL"}, ${s.platform ? `'${s.platform}'` : "NULL"}, ${t.train_id});\n`;
  }
}

// Write SQL file
fs.writeFileSync("output.sql", trainInserts + "\n" + stopInserts);

console.log("SQL file generated: output.sql");


function esc(str) {
  console.log(str)
  if (typeof str != 'string') return null;
  return str?.replace(/'/g, "''");
}