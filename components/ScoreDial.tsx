"use client";

import { useEffect, useState } from "react";

interface ScoreDialProps {
  score: number;
  verdict: "strong" | "workable" | "at-risk";
}

const VERDICT_COPY: Record<ScoreDialProps["verdict"], { label: string; color: string }> = {
  strong: { label: "Strong match", color: "#34B27B" },
  workable: { label: "Workable — needs fixes", color: "#E3A83B" },
  "at-risk": { label: "At risk of filtering", color: "#E15B4F" },
};

export default function ScoreDial({ score, verdict }: ScoreDialProps) {
  const [display, setDisplay] = useState(0);
  const radius = 78;
  const circumference = 2 * Math.PI * radius;
  const { label, color } = VERDICT_COPY[verdict];

  useEffect(() => {
    setDisplay(0);
    const raf = requestAnimationFrame(() => {
      const id = setTimeout(() => setDisplay(score), 60);
      return () => clearTimeout(id);
    });
    return () => cancelAnimationFrame(raf);
  }, [score]);

  const offset = circumference - (display / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-[200px] w-[200px]">
        <svg width="200" height="200" viewBox="0 0 200 200" className="-rotate-90">
          <circle cx="100" cy="100" r={radius} fill="none" stroke="#232A3D" strokeWidth="14" />
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="14"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: "stroke-dashoffset 900ms cubic-bezier(0.22, 1, 0.36, 1), stroke 300ms" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-mono text-5xl font-medium text-white tabular-nums">{display}</span>
          <span className="font-mono text-xs uppercase tracking-widest text-white/50">/ 100</span>
        </div>
      </div>
      <span
        className="rounded-full px-3 py-1 font-mono text-xs uppercase tracking-widest"
        style={{ color, backgroundColor: `${color}1a`, border: `1px solid ${color}55` }}
      >
        {label}
      </span>
    </div>
  );
}
