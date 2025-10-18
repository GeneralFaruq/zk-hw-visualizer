"use client";
import { useState } from "react";

export default function Calculator() {
  // === Core Tokenomics ===
  const TOTAL_SUPPLY = 1_000_000_000; // 1B CYS
  const YAPPER_POOL = 0.006 * TOTAL_SUPPLY; // 0.6% of total = 6M
  const DISTRIBUTABLE = 0.6 * YAPPER_POOL; // 60% of that = 3.6M

  // === States ===
  const [mindshare, setMindshare] = useState("");
  const [result, setResult] = useState<any>(null);

  // === Logic ===
  const calculate = () => {
    const mind = parseFloat(mindshare);
    if (isNaN(mind) || mind <= 0 || mind > 100) {
      alert("Please enter a valid mindshare between 0 and 100.");
      return;
    }

    const userShare = (mind / 100) * DISTRIBUTABLE;
    const fdvValues = [500_000_000, 1_000_000_000, 1_500_000_000, 2_000_000_000];
    const valuations = fdvValues.map((fdv) => ({
      fdv,
      price: fdv / TOTAL_SUPPLY,
      value: userShare * (fdv / TOTAL_SUPPLY),
    }));

    setResult({ userShare, valuations });
  };

  // === Render ===
  return (
    <div style={{ textAlign: "center", color: "#e2e8f0", padding: "2rem" }}>
      <h2 style={{ color: "#a5b4fc", fontSize: "1.5rem" }}>💰 Cysic Yapper Reward Calculator</h2>
      <p style={{ color: "#94a3b8", marginTop: "0.5rem" }}>
        Estimate your 3-month allocation based on your Mindshare performance.
      </p>

      <div style={{ marginTop: "1.5rem" }}>
        <label style={{ fontWeight: "bold" }}>🧠 Mindshare (%): </label>
        <input
          type="number"
          value={mindshare}
          onChange={(e) => setMindshare(e.target.value)}
          placeholder="e.g. 2.5"
          style={{
            marginLeft: "10px",
            padding: "6px",
            borderRadius: "6px",
            border: "1px solid #475569",
            backgroundColor: "#1e293b",
            color: "white",
            width: "120px",
            textAlign: "center",
          }}
        />
      </div>

      <div style={{ marginTop: "1.5rem" }}>
        <button
          onClick={calculate}
          style={{
            padding: "10px 18px",
            background: "linear-gradient(90deg, #6366f1, #8b5cf6)",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Calculate
        </button>
      </div>

      {result && (
        <div style={{ marginTop: "2rem" }}>
          <h3 style={{ color: "#c7d2fe", marginBottom: "0.5rem" }}>🎯 Your Estimated Allocation</h3>
          <p style={{ fontSize: "1.4rem", color: "#a5b4fc", fontWeight: "bold" }}>
            {result.userShare.toLocaleString()} CYS
          </p>

          <h3 style={{ marginTop: "1.5rem", color: "#c7d2fe" }}>📈 Estimated USD Value</h3>
          <table
            style={{
              margin: "1rem auto",
              borderCollapse: "collapse",
              border: "1px solid #475569",
              minWidth: "340px",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "#1e293b" }}>
                <th style={{ border: "1px solid #475569", padding: "8px" }}>FDV</th>
                <th style={{ border: "1px solid #475569", padding: "8px" }}>Price/CYS</th>
                <th style={{ border: "1px solid #475569", padding: "8px" }}>Your Value</th>
              </tr>
            </thead>
            <tbody>
              {result.valuations.map((v: any, i: number) => (
                <tr key={i}>
                  <td style={{ border: "1px solid #475569", padding: "8px" }}>
                    ${(v.fdv / 1_000_000_000).toFixed(1)}B
                  </td>
                  <td style={{ border: "1px solid #475569", padding: "8px" }}>
                    ${v.price.toFixed(3)}
                  </td>
                  <td style={{ border: "1px solid #475569", padding: "8px" }}>
                    ${v.value.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p style={{ color: "#94a3b8", fontSize: "0.9rem" }}>
            Based on 3.6M reward pool (60% of 0.6% supply) distributed to Yappers.
          </p>
        </div>
      )}
    </div>
  );
}
