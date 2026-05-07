import React from "react";

interface StatTileProps {
  label: string;
  value: string | number;
  trend?: { value: number; direction: "up" | "down" };
  tint?: string;
  icon?: React.ReactNode;
}

export default function StatTile({
  label,
  value,
  trend,
  tint = "rgba(196, 255, 0, 0.08)",
  icon,
}: StatTileProps) {
  return (
    <div
      className="stat-tile border border-[rgba(255,255,255,0.07)] relative overflow-hidden"
      style={{ background: tint }}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-body text-text-secondary mb-1">{label}</p>
          <p className="text-4xl font-display font-bold text-text-primary tracking-tight">
            {value}
          </p>
        </div>
        {icon && (
          <div className="text-2xl opacity-60">{icon}</div>
        )}
      </div>
      {trend && (
        <div className="mt-3 flex items-center gap-1">
          <span
            className={`text-sm font-mono font-semibold ${
              trend.direction === "up" ? "text-success" : "text-error"
            }`}
          >
            {trend.direction === "up" ? "↑" : "↓"} {Math.abs(trend.value)}%
          </span>
          <span className="text-xs text-text-muted">vs last week</span>
        </div>
      )}
    </div>
  );
}
