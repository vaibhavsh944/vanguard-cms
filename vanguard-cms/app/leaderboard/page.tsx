"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";
import ProgressRing from "@/components/ui/ProgressRing";

/* ── Leaderboard data (PRD §8 Category 14: Gamification) ── */
const globalLeaderboard = [
  { rank: 1, name: "Priya Mehta", xp: 12400, level: 28, streak: 45, badge: "🏆", change: 0 },
  { rank: 2, name: "Alex Rivera", xp: 11800, level: 27, streak: 32, badge: "⚡", change: 1 },
  { rank: 3, name: "Sarah Chen", xp: 11200, level: 26, streak: 28, badge: "💎", change: -1 },
  { rank: 4, name: "James Lee", xp: 10500, level: 25, streak: 21, badge: "🔥", change: 2 },
  { rank: 5, name: "Maria Garcia", xp: 9800, level: 24, streak: 19, badge: "⭐", change: 0 },
  { rank: 6, name: "Dr. Amir Khan", xp: 9200, level: 23, streak: 15, badge: "📖", change: -2 },
  { rank: 7, name: "Chen Wei", xp: 8900, level: 22, streak: 12, badge: "🎯", change: 1 },
  { rank: 8, name: "Emma Wilson", xp: 8400, level: 21, streak: 10, badge: "🌟", change: 0 },
  { rank: 9, name: "Lucas Santos", xp: 7800, level: 20, streak: 8, badge: "📚", change: 3 },
  { rank: 10, name: "Ananya Sharma", xp: 7200, level: 19, streak: 7, badge: "✨", change: -1 },
];

const currentUser = { rank: 24, name: "Riya Sharma", xp: 2340, level: 12, streak: 7, badge: "🎓" };

/* ── Streak calendar (GitHub-style heatmap — PRD §8.14) ── */
function StreakCalendar() {
  const weeks = 12;
  const today = new Date();
  const cells: { date: Date; level: number }[] = [];
  for (let i = weeks * 7 - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const level = i < 7 ? Math.floor(Math.random() * 4) + 1 : Math.floor(Math.random() * 5);
    cells.push({ date: d, level });
  }

  const levelColors = [
    "bg-subtle",
    "bg-accent/20",
    "bg-accent/40",
    "bg-accent/60",
    "bg-accent",
  ];

  return (
    <div className="flex gap-1">
      {Array.from({ length: weeks }).map((_, wi) => (
        <div key={wi} className="flex flex-col gap-1">
          {Array.from({ length: 7 }).map((_, di) => {
            const cell = cells[wi * 7 + di];
            return (
              <div key={di}
                className={`w-3 h-3 rounded-[2px] ${levelColors[cell.level]} transition-colors`}
                title={`${cell.date.toLocaleDateString()}: Level ${cell.level}`} />
            );
          })}
        </div>
      ))}
    </div>
  );
}

export default function LeaderboardPage() {
  const [tab, setTab] = useState<"global" | "course">("global");

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="student" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-text-primary">Leaderboard</h1>
              <p className="text-text-secondary font-body mt-1">Climb the ranks. Earn XP. Stay consistent.</p>
            </div>
            <div className="flex gap-2">
              {(["global", "course"] as const).map((t) => (
                <button key={t} onClick={() => setTab(t)}
                  className={`px-4 py-2 rounded-pill text-xs font-body capitalize transition-all ${tab === t ? "bg-accent text-text-inverse" : "text-text-muted hover:text-text-primary"}`}>
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main leaderboard */}
            <div className="lg:col-span-2">
              {/* Top 3 podium */}
              <div className="flex items-end justify-center gap-4 mb-8">
                {[globalLeaderboard[1], globalLeaderboard[0], globalLeaderboard[2]].map((user, i) => {
                  const heights = ["h-28", "h-36", "h-24"];
                  const ranks = [2, 1, 3];
                  const colors = ["bg-[rgba(192,192,192,0.1)]", "bg-accent/10", "bg-[rgba(205,127,50,0.1)]"];
                  const borderColors = ["border-[#c0c0c0]", "border-accent", "border-[#cd7f32]"];
                  const medalColors = ["text-[#c0c0c0]", "text-accent", "text-[#cd7f32]"];
                  return (
                    <div key={user.rank} className="flex flex-col items-center gap-2">
                      <div className={`w-14 h-14 rounded-full ${colors[i]} border-2 ${borderColors[i]} flex items-center justify-center text-2xl`}>
                        {user.badge}
                      </div>
                      <p className="text-sm font-body text-text-primary font-semibold">{user.name}</p>
                      <p className="text-xs text-text-muted font-mono">{user.xp.toLocaleString()} XP</p>
                      <div className={`w-24 ${heights[i]} ${colors[i]} border-t-2 ${borderColors[i]} rounded-t-md flex items-start justify-center pt-3`}>
                        <span className={`text-2xl font-display font-bold ${medalColors[i]}`}>#{ranks[i]}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Full table */}
              <GlassCard hover={false} padding="none">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[rgba(255,255,255,0.07)]">
                      {["Rank", "Student", "XP", "Level", "Streak", ""].map((h) => (
                        <th key={h} className="text-left px-5 py-3 text-xs text-text-muted font-mono uppercase">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {globalLeaderboard.map((u) => (
                      <tr key={u.rank} className="border-b border-[rgba(255,255,255,0.04)] hover:bg-elevated/50 transition-colors">
                        <td className="px-5 py-3">
                          <span className={`text-sm font-display font-bold ${u.rank <= 3 ? "text-accent" : "text-text-secondary"}`}>#{u.rank}</span>
                        </td>
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <span className="text-lg">{u.badge}</span>
                            <span className="text-sm font-body text-text-primary">{u.name}</span>
                          </div>
                        </td>
                        <td className="px-5 py-3 text-sm font-mono text-accent">{u.xp.toLocaleString()}</td>
                        <td className="px-5 py-3 text-sm font-mono text-brand-violet">Lv.{u.level}</td>
                        <td className="px-5 py-3 text-sm font-mono text-text-secondary">🔥{u.streak}</td>
                        <td className="px-5 py-3">
                          <span className={`text-xs font-mono ${u.change > 0 ? "text-success" : u.change < 0 ? "text-error" : "text-text-muted"}`}>
                            {u.change > 0 ? `▲${u.change}` : u.change < 0 ? `▼${Math.abs(u.change)}` : "—"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </GlassCard>
            </div>

            {/* Sidebar: Your stats */}
            <div className="space-y-4">
              {/* Your rank */}
              <GlassCard hover={false} className="text-center">
                <p className="text-xs text-text-muted font-mono uppercase mb-2">Your Rank</p>
                <p className="text-5xl font-display font-bold text-accent mb-1">#{currentUser.rank}</p>
                <p className="text-sm font-body text-text-secondary">of 12,000 students</p>
                <div className="mt-4 flex justify-center gap-6">
                  <div>
                    <p className="text-lg font-display font-bold text-text-primary">{currentUser.xp.toLocaleString()}</p>
                    <p className="text-[10px] text-text-muted font-mono">XP</p>
                  </div>
                  <div>
                    <p className="text-lg font-display font-bold text-brand-violet">Lv.{currentUser.level}</p>
                    <p className="text-[10px] text-text-muted font-mono">Level</p>
                  </div>
                  <div>
                    <p className="text-lg font-display font-bold text-success">🔥{currentUser.streak}</p>
                    <p className="text-[10px] text-text-muted font-mono">Streak</p>
                  </div>
                </div>
              </GlassCard>

              {/* XP to next level */}
              <GlassCard hover={false}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-body text-text-secondary">Next Level</span>
                  <span className="text-xs font-mono text-accent">660 XP to go</span>
                </div>
                <div className="w-full h-2 bg-subtle rounded-full overflow-hidden">
                  <div className="h-full bg-accent rounded-full transition-all duration-700" style={{ width: "78%" }} />
                </div>
              </GlassCard>

              {/* Streak calendar */}
              <GlassCard hover={false}>
                <h3 className="font-display font-semibold text-text-primary mb-4">Activity</h3>
                <StreakCalendar />
                <div className="flex items-center justify-between mt-3">
                  <span className="text-[10px] text-text-muted font-body">Less</span>
                  <div className="flex gap-1">
                    {["bg-subtle", "bg-accent/20", "bg-accent/40", "bg-accent/60", "bg-accent"].map((c, i) => (
                      <div key={i} className={`w-3 h-3 rounded-[2px] ${c}`} />
                    ))}
                  </div>
                  <span className="text-[10px] text-text-muted font-body">More</span>
                </div>
              </GlassCard>

              {/* Badges */}
              <GlassCard hover={false}>
                <h3 className="font-display font-semibold text-text-primary mb-3">Badges Earned</h3>
                <div className="flex flex-wrap gap-2">
                  {["🏆", "⚡", "📖", "🎯", "💎", "🔥", "🌟", "🎓"].map((b, i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-elevated flex items-center justify-center text-lg hover:scale-110 transition-transform cursor-pointer" title="Badge">{b}</div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
