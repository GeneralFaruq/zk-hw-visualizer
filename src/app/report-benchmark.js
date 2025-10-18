// report-benchmark.js
// Usage example (after deployment):
// node report-benchmark.js https://your-vercel-app.vercel.app/api/benchmarks YOUR_API_KEY my-computer

import fetch from "node-fetch";

async function run() {
  const apiUrl = process.argv[2];  // first argument (your endpoint)
  const apiKey = process.argv[3];  // second argument (your secret key)
  const name = process.argv[4] || "local";  // optional: name of the device

  if (!apiUrl || !apiKey) {
    console.error("❌ Usage: node report-benchmark.js <apiUrl> <apiKey> <name>");
    process.exit(1);
  }

  // You can replace these with actual benchmark numbers
  const cpu_ms = Math.round(200 + Math.random() * 300);
  const gpu_ms = Math.round(80 + Math.random() * 120);
  const cysic_ms = Math.round(10 + Math.random() * 40);

  const payload = {
    name,
    timestamp: new Date().toISOString(),
    cpu_ms,
    gpu_ms,
    cysic_ms,
    info: "auto-report",
  };

  const res = await fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey,
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  console.log("✅ Posted:", data);
}

run().catch(console.error);
