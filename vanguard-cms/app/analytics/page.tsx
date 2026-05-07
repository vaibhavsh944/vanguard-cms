"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";
import StatTile from "@/components/ui/StatTile";
import ProgressRing from "@/components/ui/ProgressRing";

const enrollmentData = [120, 180, 210, 340, 290, 420, 380, 510, 470, 620, 580, 720];
const revenueData =    [800, 1200, 1800, 2400, 2100, 3200, 2900, 3800, 3600, 4200, 4800, 5400];
const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const topCourses = [
  { name: "Advanced React Patterns", students: 2340, revenue: 12400, completion: 72, color: "#8b5cf6" },
  { name: "Machine Learning Foundations", students: 1850, revenue: 9100, completion: 65, color: "#06b6d4" },
  { name: "System Design Masterclass", students: 3200, revenue: 15800, completion: 78, color: "#10b981" },
  { name: "TypeScript Deep Dive", students: 1200, revenue: 5900, completion: 58, color: "#f59e0b" },
];

const dropoffFunnel = [
  { stage: "Visited Course", count: 10000, pct: 100 },
  { stage: "Enrolled", count: 4200, pct: 42 },
  { stage: "Started Lesson 1", count: 3800, pct: 38 },
  { stage: "Completed 25%", count: 2900, pct: 29 },
  { stage: "Completed 50%", count: 2100, pct: 21 },
  { stage: "Completed 75%", count: 1400, pct: 14 },
  { stage: "Graduated", count: 980, pct: 9.8 },
];

export default function AnalyticsPage() {
  const [period, setPeriod] = useState("12m");
  const maxEnroll = Math.max(...enrollmentData);

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="instructor" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-text-primary">Analytics</h1>
              <p className="text-text-secondary font-body mt-1">Performance insights across all courses.</p>
            </div>
            <div className="flex gap-2">
              {["7d","30d","12m"].map((p) => (
                <button key={p} onClick={() => setPeriod(p)}
                  className={`px-3 py-1.5 rounded-pill text-xs font-mono transition-all ${period === p ? "bg-accent text-text-inverse" : "text-text-muted hover:text-text-primary"}`}>
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatTile label="Total Enrollments" value="8,420" trend={{ value: 22, direction: "up" }} tint="rgba(196,255,0,0.06)" />
            <StatTile label="Total Revenue" value="$43,200" trend={{ value: 18, direction: "up" }} tint="rgba(139,92,246,0.06)" />
            <StatTile label="Avg Completion" value="68%" trend={{ value: 5, direction: "up" }} tint="rgba(74,222,128,0.06)" />
            <StatTile label="Avg Rating" value="4.8" trend={{ value: 3, direction: "up" }} tint="rgba(245,158,11,0.06)" />
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Enrollment Trend */}
            <GlassCard>
              <h3 className="font-display font-semibold text-text-primary mb-4">Enrollment Trend</h3>
              <div className="flex items-end gap-1.5 h-36">
                {enrollmentData.map((v, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full rounded-t-sm bg-accent/60 transition-all" style={{ height: `${(v / maxEnroll) * 100}%`, minHeight: 2 }} />
                    <span className="text-[8px] text-text-muted font-mono">{months[i]}</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Dropout Funnel */}
            <GlassCard>
              <h3 className="font-display font-semibold text-text-primary mb-4">Student Funnel</h3>
              <div className="space-y-2">
                {dropoffFunnel.map((step, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="text-[10px] text-text-muted font-body w-28 truncate">{step.stage}</span>
                    <div className="flex-1 h-5 bg-subtle rounded-sm overflow-hidden relative">
                      <div className="absolute inset-y-0 left-0 rounded-sm transition-all duration-700"
                        style={{ width: `${step.pct}%`, background: `rgba(196,255,0,${0.2 + (step.pct / 100) * 0.6})` }} />
                    </div>
                    <span className="text-xs text-text-secondary font-mono w-12 text-right">{step.count.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Top Courses */}
          <h3 className="font-display font-semibold text-lg text-text-primary mb-4">Course Performance</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {topCourses.map((c) => (
              <GlassCard key={c.name} className="flex items-center gap-4">
                <div className="w-2 h-14 rounded-full" style={{ background: c.color }} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-body text-text-primary font-semibold truncate">{c.name}</p>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-xs text-text-muted font-mono">{c.students.toLocaleString()} students</span>
                    <span className="text-xs text-success font-mono">${c.revenue.toLocaleString()}</span>
                  </div>
                </div>
                <ProgressRing value={c.completion} size={48} strokeWidth={3} color={c.color}>
                  <span className="text-[9px] font-mono text-text-muted">{c.completion}%</span>
                </ProgressRing>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
