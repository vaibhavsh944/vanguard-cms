"use client";

import React, { useState, useEffect, useCallback } from "react";

interface CardSwapProps {
  cards: { title: string; instructor: string; image: string; tag: string }[];
  delay?: number;
  className?: string;
}

export default function CardSwap({ cards, delay = 3500, className = "" }: CardSwapProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextCard = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % cards.length);
  }, [cards.length]);

  useEffect(() => {
    const interval = setInterval(nextCard, delay);
    return () => clearInterval(interval);
  }, [nextCard, delay]);

  return (
    <div className={`relative w-full h-[400px] perspective-[800px] ${className}`}>
      {cards.map((card, i) => {
        const offset = ((i - activeIndex + cards.length) % cards.length);
        const isActive = offset === 0;
        const zIndex = cards.length - offset;

        return (
          <div
            key={i}
            className="absolute inset-0 transition-all duration-700 ease-spring rounded-lg overflow-hidden"
            style={{
              zIndex,
              transform: `
                translateY(${offset * 20}px)
                scale(${1 - offset * 0.05})
                rotateX(${offset * 2}deg)
              `,
              opacity: offset > 2 ? 0 : 1 - offset * 0.2,
              filter: isActive ? "none" : `brightness(${0.7 - offset * 0.1})`,
            }}
          >
            <div className="w-full h-full bg-surface border border-[rgba(255,255,255,0.08)] rounded-lg overflow-hidden">
              {/* Card Image */}
              <div
                className="h-[60%] bg-cover bg-center relative"
                style={{ background: `linear-gradient(135deg, ${["#8b5cf6","#06b6d4","#10b981","#f43f5e"][i % 4]}22, #14141400)` }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 rounded-pill bg-accent text-text-inverse text-xs font-display font-semibold">
                    {card.tag}
                  </span>
                </div>
                {/* Play button overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-[rgba(0,0,0,0.5)] backdrop-blur-sm
                    flex items-center justify-center border border-[rgba(255,255,255,0.2)]">
                    <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
              {/* Card Info */}
              <div className="p-5">
                <h3 className="font-display font-semibold text-lg text-text-primary mb-1 line-clamp-1">
                  {card.title}
                </h3>
                <p className="text-sm text-text-secondary font-body flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-brand-violet inline-flex items-center justify-center text-[10px] text-white">
                    {card.instructor.charAt(0)}
                  </span>
                  {card.instructor}
                </p>
                <div className="flex items-center gap-3 mt-3">
                  <span className="text-xs text-accent font-mono">★ 4.9</span>
                  <span className="text-xs text-text-muted">•</span>
                  <span className="text-xs text-text-muted">12h 30m</span>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
