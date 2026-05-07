"use client";

import React, { useRef, useEffect, useCallback } from "react";

interface TextPressureProps {
  text: string;
  className?: string;
  maxDistance?: number;
}

export default function TextPressure({ text, className = "", maxDistance = 150 }: TextPressureProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const charsRef = useRef<HTMLSpanElement[]>([]);
  const rafRef = useRef<number>(0);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouseRef.current = { x: e.clientX, y: e.clientY };
  }, []);

  useEffect(() => {
    document.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      charsRef.current.forEach((char) => {
        if (!char) return;
        const rect = char.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = mouseRef.current.x - cx;
        const dy = mouseRef.current.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);

        const t = Math.max(0, 1 - dist / maxDistance);
        const targetWeight = 100 + t * 800; // 100 → 900
        const currentWeight = parseFloat(char.style.fontWeight || "100");
        const newWeight = currentWeight + (targetWeight - currentWeight) * 0.12;

        char.style.fontWeight = `${Math.round(newWeight)}`;
        char.style.fontStretch = `${75 + t * 50}%`;
      });
      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [handleMouseMove, maxDistance]);

  return (
    <div ref={containerRef} className={`font-display ${className}`} aria-label={text}>
      {text.split("").map((char, i) => (
        <span
          key={i}
          ref={(el) => { if (el) charsRef.current[i] = el; }}
          className="inline-block transition-none"
          style={{ fontWeight: 100, fontStretch: "75%", fontVariationSettings: "'wght' 100" }}
          aria-hidden="true"
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </div>
  );
}
