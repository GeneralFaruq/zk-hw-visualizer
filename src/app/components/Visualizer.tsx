"use client";
import { useEffect, useState } from "react";

type Benchmark = {
  name: string;
  hashRate: number;
  power: number;
  efficiency: number;
};

export default function Visualizer() {
  const [benchmarks, setBenchmarks] = useState<Benchmark[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchBenchmarks = async () => {
    setLoading(true);
    await new Promise((res) => setTimeout(res, 1000));

    const data: Benchmark[] = [
      { name: "Cysic ZK-ASIC v1", hashRate: 5200, power: 800, efficiency: 6.5 },
      { name: "NVIDIA RTX 4090", hashRate: 1500, power: 450, efficiency: 3.3 },
      { name: "AMD MI300X", hashRate: 2400, power: 600, efficiency: 4.0 },
      { name: "Intel Gaudi 2", hashRate: 1300, power: 500, efficiency: 2.6 },
    ];

    setBenchmarks(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchBenchmarks();
  }, []);

  return (
    <div>
      <h2 style={{ textAlign: "center", color: "#a5b4fc" }}>Hardware Visualizer</h2>
      <p style={{ textAlign: "center", color: "#cbd5e1" }}>
        Real-time benchmark visualization for ZK proving hardware.
      </p>

      <div style={{ textAlign: "right", marginTop: "10px" }}>
        <button onClick={fetchBenchmarks} disabled={loading}>
          {loading ? "Refreshing..." : "Refresh Data"}
        </button>
      </div>

      <div className="grid">
        {benchmarks.map((b, index) => (
          <div className="card" key={index}>
            <h3 style={{ color: "#a5b4fc" }}>{b.name}</h3>
            <p>⚙️ <strong>Hash Rate:</strong> {b.hashRate} MH/s</p>
            <p>⚡ <strong>Power Draw:</strong> {b.power} W</p>
            <p>🌿 <strong>Efficiency:</strong> {b.efficiency.toFixed(2)} MH/W</p>
          </div>
        ))}
      </div>
    </div>
  );
}
