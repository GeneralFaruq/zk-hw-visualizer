// src/app/api/benchmarks/route.ts
import { NextResponse } from "next/server";

type Bench = {
  id: string;
  name: string;          // e.g. "prov-01" or "local"
  timestamp: string;     // ISO
  cpu_ms: number;        // latency ms
  gpu_ms?: number;
  cysic_ms?: number;
  info?: string;
};

const API_KEY = process.env.BENCH_API_KEY || "dev-local-key";

/**
 * Simple in-memory store for demo. NOTE: ephemeral on serverless platforms.
 * For durable storage, use Supabase / Postgres / S3 / GitHub commit, instructions below.
 */
let STORE: Bench[] = [
  {
    id: "demo-1",
    name: "demo-prover",
    timestamp: new Date().toISOString(),
    cpu_ms: 320,
    gpu_ms: 140,
    cysic_ms: 18,
    info: "demo snapshot"
  }
];

export async function GET() {
  // Return latest N measurements (sorted desc)
  const data = STORE.slice().sort((a, b) => b.timestamp.localeCompare(a.timestamp));
  return NextResponse.json({ ok: true, data });
}

export async function POST(request: Request) {
  const key = request.headers.get("x-api-key") || "";
  if (key !== API_KEY) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch (e) {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  // Basic validation
  const now = new Date().toISOString();
  const item: Bench = {
    id: (Math.random() + 1).toString(36).slice(2, 9),
    name: (body.name || "unknown"),
    timestamp: body.timestamp || now,
    cpu_ms: Number(body.cpu_ms || 0),
    gpu_ms: body.gpu_ms ? Number(body.gpu_ms) : undefined,
    cysic_ms: body.cysic_ms ? Number(body.cysic_ms) : undefined,
    info: body.info || ""
  };

  // Insert into memory store (keep last 200)
  STORE.unshift(item);
  if (STORE.length > 200) STORE = STORE.slice(0, 200);

  return NextResponse.json({ ok: true, item });
}
