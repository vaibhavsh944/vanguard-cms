"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";
import StatTile from "@/components/ui/StatTile";
import LightBeamButton from "@/components/ui/LightBeamButton";

const atRisk = [
  { name: "Chen Wei", score: 92, lastActive: "14 days ago", reason: "Inactive 2+ weeks, failing scores", completion: 18 },
  { name: "Lucas Santos", score: 78, lastActive: "7 days ago", reason: "Below passing average", completion: 32 },
  { name: "Emma Wilson", score: 65, lastActive: "3 days ago", reason: "Missed 2 deadlines", completion: 45 },
];

const auditLogs = [
  { action: "User role changed", actor: "admin@vanguard.com", target: "james@example.com", detail: "student → instructor", time: "10 min ago" },
  { action: "Course published", actor: "sarah@example.com", target: "React Server Components", detail: "Draft → Published", time: "1 hour ago" },
  { action: "Grade override", actor: "amir@example.com", target: "chen@example.com", detail: "Quiz 2: 55→65", time: "3 hours ago" },
  { action: "Bulk enrollment", actor: "admin@vanguard.com", target: "ML Foundations", detail: "42 students via CSV", time: "5 hours ago" },
];

const compliance = [
  { label: "WCAG 2.1 AA", status: "pass", score: "98%" },
  { label: "GDPR Data Protection", status: "pass", score: "100%" },
  { label: "SOC 2 Type II", status: "progress", score: "75%" },
  { label: "FERPA Education Records", status: "pass", score: "100%" },
];

function riskColor(s: number) {
  if (s >= 80) return { bg: "bg-error/10", text: "text-error", label: "High" };
  if (s >= 60) return { bg: "bg-warning/10", text: "text-warning", label: "Medium" };
  return { bg: "bg-success/10", text: "text-success", label: "Low" };
}

export default function AdminReportsPage() {
  const [tab, setTab] = useState<"at-risk" | "compliance" | "audit">("at-risk");

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="admin" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          <h1 className="text-3xl font-display font-bold text-text-primary mb-2">Reports</h1>
          <p className="text-text-secondary font-body mb-8">At-risk students, compliance, and audit trail.</p>

          <div className="flex gap-1 mb-8 border-b border-[rgba(255,255,255,0.07)]">
            {(["at-risk", "compliance", "audit"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-5 py-3 text-sm font-body capitalize relative transition-colors ${tab === t ? "text-accent" : "text-text-muted hover:text-text-primary"}`}>
                {t.replace("-", " ")}
                {tab === t && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
              </button>
            ))}
          </div>

          {tab === "at-risk" && (
            <div className="space-y-3 animate-fade-in">
              <div className="grid grid-cols-3 gap-4 mb-6">
                <StatTile label="High Risk" value="1" tint="rgba(248,113,113,0.08)" />
                <StatTile label="Medium Risk" value="2" tint="rgba(251,191,36,0.08)" />
                <StatTile label="Monitored" value="3" tint="rgba(196,255,0,0.06)" />
              </div>
              {atRisk.map((s) => {
                const r = riskColor(s.score);
                return (
                  <GlassCard key={s.name} hover={false} className="flex items-center gap-4">
                    <div className="w-11 h-11 rounded-full bg-brand-violet flex items-center justify-center text-white text-sm font-bold shrink-0">{s.name[0]}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-body font-semibold text-text-primary">{s.name}</span>
                        <span className={`px-2 py-0.5 rounded-pill text-[10px] font-mono ${r.bg} ${r.text}`}>{r.label}</span>
                      </div>
                      <p className="text-xs text-text-muted font-body mt-0.5">{s.reason}</p>
                      <span className="text-[10px] text-text-muted font-mono">Last active: {s.lastActive} · {s.completion}% complete</span>
                    </div>
                    <p className={`text-2xl font-display font-bold ${r.text} shrink-0`}>{s.score}</p>
                    <LightBeamButton size="sm" gradientColors={["#f43f5e", "#f59e0b", "#f43f5e"]}>Intervene</LightBeamButton>
                  </GlassCard>
                );
              })}
            </div>
          )}

          {tab === "compliance" && (
            <GlassCard hover={false} padding="none" className="animate-fade-in">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[rgba(255,255,255,0.07)]">
                    {["Standard", "Status", "Score"].map((h) => (
                      <th key={h} className="text-left px-5 py-3 text-xs text-text-muted font-mono uppercase">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compliance.map((c) => (
                    <tr key={c.label} className="border-b border-[rgba(255,255,255,0.04)] hover:bg-elevated/50 transition-colors">
                      <td className="px-5 py-4 text-sm font-body text-text-primary">{c.label}</td>
                      <td className="px-5 py-4">
                        <span className={`px-2 py-0.5 rounded-pill text-[10px] font-mono ${c.status === "pass" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}`}>
                          {c.status === "pass" ? "✓ Pass" : "⏳ In Progress"}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-sm font-mono text-text-primary">{c.score}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </GlassCard>
          )}

          {tab === "audit" && (
            <div className="space-y-2 animate-fade-in">
              {auditLogs.map((log, i) => (
                <GlassCard key={i} hover={false} padding="sm" className="flex items-start gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent mt-1.5 shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-body text-text-primary">
                      <span className="font-semibold">{log.action}</span>
                      <span className="text-text-muted"> by </span>
                      <span className="text-accent">{log.actor}</span>
                    </p>
                    <p className="text-xs text-text-secondary font-body mt-0.5">
                      Target: <span className="text-text-primary">{log.target}</span> · {log.detail}
                    </p>
                  </div>
                  <span className="text-[10px] text-text-muted font-mono shrink-0">{log.time}</span>
                </GlassCard>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
