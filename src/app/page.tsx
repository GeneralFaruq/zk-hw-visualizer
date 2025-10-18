"use client";

import React, { useState } from "react";
import "./globals.css";

export default function CysicApp() {
  const [activeTab, setActiveTab] = useState<"hardware" | "reward" | "quiz">("hardware");
  const [result, setResult] = useState<React.ReactNode | null>(null);

  // ----------------------------
  // Hardware Visualizer Section
  // ----------------------------
  const [selectedHardware, setSelectedHardware] = useState("");
  const [benchmarkResult, setBenchmarkResult] = useState<any>(null);

  const hardwareProfiles = {
  GPU: { hashRate: "85 MH/s", cores: 5120, ram: "8 GB GDDR6", score: "92%" },
  CPU: { hashRate: "1.2 MH/s", cores: 16, ram: "32 GB DDR5", score: "68%" },
  ASIC: { hashRate: "110 TH/s", cores: "-", ram: "2 GB", score: "99%" },
  FPGA: { hashRate: "25 GH/s", cores: "-", ram: "4 GB", score: "85%" },
};

  const [hardwareType, setHardwareType] = useState("CPU");
  const [hashRate, setHashRate] = useState("");
  const [cores, setCores] = useState("");
  const [ram, setRam] = useState("");

  const handleHardwareTest = () => {
    if (!hashRate || !cores || !ram) {
      alert("Please fill in all fields before running benchmark.");
      return;
    }

    const performanceScore =
      parseFloat(hashRate) * parseInt(cores) * parseFloat(ram) * (hardwareType === "GPU" ? 1.8 : 1.2);

    setResult(
      <div className="result result-animate">
        <h3>Hardware Benchmark</h3>
        <p>Device Type: <strong>{hardwareType}</strong></p>
        <p>Performance Score: <strong>{performanceScore.toFixed(2)} pts</strong></p>
        <p>Estimated ZK Proofs per Minute: <strong>{(performanceScore / 5000).toFixed(2)}</strong></p>
      </div>
    );
  };

  // ----------------------------
  // Reward Calculator Section
  // ----------------------------
  const [mindshare, setMindshare] = useState("");
  const [allocation, setAllocation] = useState<number | null>(null);

  const totalSupply = 1_000_000_000;
  const rewardPoolPercent = 0.6;
  const yapperShare = 0.6;
  const rewardPool = (rewardPoolPercent / 100) * totalSupply * yapperShare;

  const fdvs = [500_000_000, 1_000_000_000, 1_500_000_000, 2_000_000_000];

  const handleRewardCalculate = () => {
    if (mindshare === "" || parseFloat(mindshare) <= 0 || parseFloat(mindshare) > 100) {
      alert("Enter a valid mindshare percentage (1–100).");
      return;
    }

    const userAllocation = (parseFloat(mindshare) / 100) * rewardPool;
    setAllocation(userAllocation);
  };

  // ----------------------------
  // Quiz Section
  // ----------------------------
  const quizQuestions = [
    {
      question: "What is Cysic primarily focused on?",
      options: ["ZK Hardware Acceleration", "Blockchain Gaming", "NFT Trading", "AI Chatbots"],
      answer: "ZK Hardware Acceleration",
    },
    {
      question: "Which technology does Cysic help scale?",
      options: ["Machine Learning", "Zero-Knowledge Proofs", "IoT Devices", "Smart Contracts"],
      answer: "Zero-Knowledge Proofs",
    },
    {
      question: "Cysic’s architecture is best described as:",
      options: ["Pure Software ZK Rollup", "GPU Miner Network", "Hardware-Accelerated ZK Infrastructure", "Cloud Database"],
      answer: "Hardware-Accelerated ZK Infrastructure",
    },
    {
      question: "What is the main benefit of ZK acceleration?",
      options: ["Higher Gas Fees", "Faster Proof Generation", "Centralized Control", "Slower Verification"],
      answer: "Faster Proof Generation",
    },
    {
      question: "Cysic aims to make ZK proofs run on:",
      options: ["CPU only", "Smartphones", "Dedicated Hardware", "Quantum Computers"],
      answer: "Dedicated Hardware",
    },
    {
      question: "The Cysic ecosystem rewards participants based on:",
      options: ["Random Airdrops", "NFT Minting", "Mindshare Contribution", "Mining Power"],
      answer: "Mindshare Contribution",
    },
    {
      question: "Which blockchain use-case benefits most from ZK acceleration?",
      options: ["Gaming", "File Storage", "Privacy & Scaling", "Advertising"],
      answer: "Privacy & Scaling",
    },
    {
      question: "Cysic’s reward pool represents what % of total supply?",
      options: ["6%", "0.6%", "60%", "16%"],
      answer: "0.6%",
    },
    {
      question: "Which term describes Cysic community participants?",
      options: ["Miners", "Validators", "Yappers", "Farmers"],
      answer: "Yappers",
    },
    {
      question: "The main unit of ZK proof output is measured in:",
      options: ["Hashrate", "Proofs per Second", "Blocks", "Transactions"],
      answer: "Proofs per Second",
    },
  ];

  const [quizStep, setQuizStep] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = (option: string) => {
    const currentQuestion = quizQuestions[quizStep];
    if (option === currentQuestion.answer) {
      setScore(score + 1);
    }

    if (quizStep + 1 < quizQuestions.length) {
      setQuizStep(quizStep + 1);
    } else {
      setResult(
        <div className="result">
          <h3>Quiz Complete 🎉</h3>
          <p>Your Score: {score + (option === currentQuestion.answer ? 1 : 0)} / {quizQuestions.length}</p>
          <button onClick={restartQuiz}>Restart Quiz</button>
        </div>
      );
      setQuizStep(0);
      setScore(0);
    }
  };

  const restartQuiz = () => {
    setResult(null);
    setQuizStep(0);
    setScore(0);
  };

  // ----------------------------
  // Render Section Based on Tab
  // ----------------------------
  const renderSection = () => {
    if (activeTab === "hardware") {
      return (
        <div>
          <h2>🔧 Hardware Visualizer</h2>
          <select
            value={selectedHardware}
            onChange={(e) => setSelectedHardware(e.target.value)}
          >
            <option value="">Select Hardware Type</option>
            <option value="GPU">GPU</option>
            <option value="CPU">CPU</option>
            <option value="ASIC">ASIC</option>
            <option value="FPGA">FPGA</option>
          </select>

          <button
            onClick={() => {
              if (!selectedHardware) return;
              const profile = hardwareProfiles[selectedHardware as keyof typeof hardwareProfiles];
              setBenchmarkResult(profile);
            }}
          >
            Run Benchmark
          </button>

          {benchmarkResult && (
            <div className="result result-animate">
              <h3>{selectedHardware} Benchmark Results</h3>
              <table>
                <thead>
                  <tr>
                    <th>Property</th>
                    <th>Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Hash Rate</td>
                    <td>{benchmarkResult.hashRate}</td>
                  </tr>
                  <tr>
                    <td>Cores</td>
                    <td>{benchmarkResult.cores}</td>
                  </tr>
                  <tr>
                    <td>Memory</td>
                    <td>{benchmarkResult.ram}</td>
                  </tr>
                  <tr>
                    <td>Performance Score</td>
                    <td>{benchmarkResult.score}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          )}
    </div>
      );
    }

    if (activeTab === "reward") {
      return (
        <div>
          <h2>💰 Reward Calculator</h2>
          <input
            type="number"
            placeholder="Enter your 3M Mindshare (%)"
            value={mindshare}
            onChange={(e) => setMindshare(e.target.value)}
          />
          <button onClick={handleRewardCalculate}>Calculate Allocation</button>

          {allocation !== null && (
            <div className="result result-animate">
              <p>Your Allocation: <strong>{allocation.toLocaleString()} CYS</strong></p>
              <table style={{ width: "100%", marginTop: "10px", color: "#f1f5f9" }}>
                <thead>
                  <tr>
                    <th>FDV</th>
                    <th>Estimated Value</th>
                  </tr>
                </thead>
                <tbody>
                  {fdvs.map((fdv) => {
                    const value = allocation * (fdv / totalSupply);
                    return (
                      <tr key={fdv}>
                        <td>${(fdv / 1_000_000_000).toFixed(1)}B</td>
                        <td>${value.toFixed(2)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      );
    }

    if (activeTab === "quiz") {
      const currentQuestion = quizQuestions[quizStep];
      return (
        <div>
          <h2>🧠 Cysic Quiz</h2>
          <p>{currentQuestion.question}</p>
          {currentQuestion.options.map((option, index) => (
            <button key={index} onClick={() => handleAnswer(option)} style={{ marginTop: "10px" }}>
              {option}
            </button>
          ))}
        </div>
      );
    }
  };

  return (
    <main className="container">
      <h1>Cysic ZK Hardware Visualizer</h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "15px", marginBottom: "25px" }}>
        <button onClick={() => { setActiveTab("hardware"); setResult(null); }}>Hardware</button>
        <button onClick={() => { setActiveTab("reward"); setResult(null); }}>Reward</button>
        <button onClick={() => { setActiveTab("quiz"); setResult(null); }}>Quiz</button>
      </div>

      {renderSection()}

      {result && <div style={{ marginTop: "25px" }}>{result}</div>}
    </main>
  );
}
