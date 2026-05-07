"use client";

import React from "react";

interface LightBeamButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  gradientColors?: [string, string, string];
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  variant?: "primary" | "ghost";
}

export default function LightBeamButton({
  children,
  className = "",
  gradientColors = ["#8b5cf6", "#06b6d4", "#8b5cf6"],
  size = "md",
  loading = false,
  variant = "primary",
  ...props
}: LightBeamButtonProps) {
  const sizeClasses = {
    sm: "px-5 py-2 text-sm",
    md: "px-8 py-3 text-base",
    lg: "px-12 py-4 text-lg",
  };

  if (variant === "ghost") {
    return (
      <button
        className={`relative font-display font-semibold tracking-wide rounded-pill
          border border-[rgba(255,255,255,0.15)] bg-transparent text-text-primary
          hover:bg-[rgba(255,255,255,0.06)] hover:border-[rgba(255,255,255,0.25)]
          transition-all duration-300 ease-smooth btn-press
          ${sizeClasses[size]} ${className}`}
        disabled={loading}
        {...props}
      >
        {loading ? <LoadingSpinner /> : children}
      </button>
    );
  }

  return (
    <button
      className={`group relative rounded-pill font-display font-semibold tracking-wide
        btn-press transition-transform duration-300 ease-spring hover:scale-[1.03]
        ${sizeClasses[size]} ${className}`}
      disabled={loading}
      style={
        {
          "--lb-c1": gradientColors[0],
          "--lb-c2": gradientColors[1],
          "--lb-c3": gradientColors[2],
        } as React.CSSProperties
      }
      {...props}
    >
      {/* Rotating gradient border */}
      <span className="absolute inset-0 rounded-pill lightbeam-border" />
      {/* Inner dark bg */}
      <span className="absolute inset-[2px] rounded-pill bg-base" />
      {/* Hover shine */}
      <span className="absolute inset-[2px] rounded-pill bg-transparent group-hover:bg-[rgba(255,255,255,0.05)] transition-colors duration-300" />
      {/* Content */}
      <span className="relative z-10 flex items-center justify-center gap-2 text-text-primary">
        {loading ? <LoadingSpinner /> : children}
      </span>
    </button>
  );
}

function LoadingSpinner() {
  return (
    <svg
      className="animate-spin h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}
