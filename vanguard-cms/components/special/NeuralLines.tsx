"use client";

import React from "react";

interface NeuralLinesProps {
  className?: string;
}

export default function NeuralLines({ className = "" }: NeuralLinesProps) {
  const paths = [
    "M 50,200 C 150,100 350,300 500,200 S 700,50 900,200",
    "M 0,350 C 200,250 300,450 500,350 S 700,200 1000,350",
    "M 100,100 C 250,200 400,50 550,150 S 750,300 950,100",
    "M 0,500 C 150,400 350,550 500,450 S 750,350 1000,500",
    "M 200,50 C 300,150 450,20 600,120 S 800,250 1000,50",
  ];

  const branches = [
    "M 350,300 C 380,350 420,340 450,380",
    "M 500,200 C 520,150 560,160 580,120",
    "M 550,150 C 600,180 620,140 660,170",
    "M 300,450 C 340,480 360,460 400,490",
  ];

  return (
    <svg
      className={`w-full h-full ${className}`}
      viewBox="0 0 1000 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="neural-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.6" />
          <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#a78b71" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      {/* Main neural paths */}
      {paths.map((d, i) => (
        <path
          key={`main-${i}`}
          d={d}
          fill="none"
          stroke="url(#neural-gradient)"
          strokeWidth={1.5}
          opacity={0.4 + (i % 2) * 0.2}
          className="neural-lines"
          style={{ animationDelay: `${i * 0.5}s` }}
        />
      ))}

      {/* Branch paths */}
      {branches.map((d, i) => (
        <path
          key={`branch-${i}`}
          d={d}
          fill="none"
          stroke="#a78b71"
          strokeWidth={1}
          opacity={0.3}
          strokeDasharray="4 6"
          className="neural-lines"
          style={{ animationDelay: `${i * 0.7 + 0.3}s` }}
        />
      ))}

      {/* Node dots */}
      {[
        [350, 300], [500, 200], [550, 150], [300, 450],
        [500, 350], [200, 200], [700, 200], [600, 120],
      ].map(([cx, cy], i) => (
        <circle
          key={`node-${i}`}
          cx={cx}
          cy={cy}
          r={3}
          fill="#a78b71"
          opacity={0.6}
          className="animate-pulse-glow"
          style={{ animationDelay: `${i * 0.4}s` }}
        />
      ))}
    </svg>
  );
}
