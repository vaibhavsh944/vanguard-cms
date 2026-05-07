"use client";

import React from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import StatTile from "@/components/ui/StatTile";
import GlassCard from "@/components/ui/GlassCard";
import LightBeamButton from "@/components/ui/LightBeamButton";
import ProgressRing from "@/components/ui/ProgressRing";

const revenueData = [320, 480, 560, 420, 680, 720, 890, 940, 810, 1050, 1120, 1340];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const maxRevenue = Math.max(...revenueData);

const myCourses = [
  { title: "Advanced React Patterns", students: 2340, rating: 4.9, revenue: "$12,400", status: "Published", completionRate: 72 },
  { title: "TypeScript Deep Dive", students: 1200, rating: 4.7, revenue: "$8,200", status: "Published", completionRate: 65 },
  { title: "Next.js Masterclass", students: 0, rating: 0, revenue: "$0", status: "Draft", completionRate: 0 },
];

const recentActivity = [
  { text: "Alex M. completed Module 3 Quiz", time: "12 min ago", type: "completion" },
  { text: "New question in React Patterns forum", time: "35 min ago", type: "forum" },
  { text: "Priya K. submitted assignment", time: "1 hour ago", type: "submission" },
  { text: "5 new enrollments in TypeScript course", time: "3 hours ago", type: "enrollment" },
  { text: "James W. left a 5-star review", time: "5 hours ago", type: "review" },
];

const activityIcons: Record<string, string> = { completion: "✓", forum: "💬", submission: "📝", enrollment: "📚", review: "⭐" };
const activityColors: Record<string, string> = { completion: "bg-success/10 text-success", forum: "bg-brand-cyan/10 text-brand-cyan", submission: "bg-brand-violet/10 text-brand-violet", enrollment: "bg-accent/10 text-accent", review: "bg-warning/10 text-warning" };

export default function InstructorDashboard() {
  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="instructor" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatTile label="Total Students" value="3,540" trend={{ value: 18, direction: "up" }} tint="rgba(196,255,0,0.06)" />
            <StatTile label="Revenue (MTD)" value="$4,280" trend={{ value: 24, direction: "up" }} tint="rgba(139,92,246,0.06)" />
            <StatTile label="Avg Rating" value="4.8" trend={{ value: 2, direction: "up" }} tint="rgba(245,158,11,0.06)" />
            <StatTile label="Completion Rate" value="68%" trend={{ value: 5, direction: "up" }} tint="rgba(74,222,128,0.06)" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Revenue Chart */}
            <GlassCard className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display font-semibold text-lg text-text-primary">Revenue</h3>
                <span className="text-xs text-text-muted font-mono">2026</span>
              </div>
              <div className="flex items-end gap-2 h-44">
                {revenueData.map((val, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                    <span className="text-[9px] text-text-muted font-mono">${val}</span>
                    <div className="w-full relative rounded-t-sm overflow-hidden" style={{ height: `${(val / maxRevenue) * 100}%`, minHeight: 4 }}>
                      <div className={`absolute inset-0 ${i === new Date().getMonth() ? "bg-accent" : "bg-brand-violet/40"} transition-all`} />
                    </div>
                    <span className={`text-[10px] font-mono ${i === new Date().getMonth() ? "text-accent font-bold" : "text-text-muted"}`}>{months[i]}</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Activity Feed */}
            <GlassCard>
              <h3 className="font-display font-semibold text-lg text-text-primary mb-4">Activity</h3>
              <div className="space-y-3">
                {recentActivity.map((a, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 ${activityColors[a.type]}`}>
                      {activityIcons[a.type]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-body text-text-primary">{a.text}</p>
                      <p className="text-[10px] text-text-muted">{a.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* My Courses */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-lg text-text-primary">My Courses</h3>
            <LightBeamButton size="sm">+ New Course</LightBeamButton>
          </div>
          <GlassCard hover={false} padding="none">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[rgba(255,255,255,0.07)]">
                  <th className="text-left px-5 py-3 text-xs text-text-muted font-mono uppercase">Course</th>
                  <th className="text-center px-3 py-3 text-xs text-text-muted font-mono uppercase">Students</th>
                  <th className="text-center px-3 py-3 text-xs text-text-muted font-mono uppercase">Rating</th>
                  <th className="text-center px-3 py-3 text-xs text-text-muted font-mono uppercase">Revenue</th>
                  <th className="text-center px-3 py-3 text-xs text-text-muted font-mono uppercase">Completion</th>
                  <th className="text-center px-3 py-3 text-xs text-text-muted font-mono uppercase">Status</th>
                  <th className="text-center px-3 py-3 text-xs text-text-muted font-mono uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {myCourses.map((c) => (
                  <tr key={c.title} className="border-b border-[rgba(255,255,255,0.04)] hover:bg-elevated/50 transition-colors">
                    <td className="px-5 py-4 text-sm font-body text-text-primary font-medium">{c.title}</td>
                    <td className="px-3 py-4 text-center text-sm font-mono text-text-secondary">{c.students.toLocaleString()}</td>
                    <td className="px-3 py-4 text-center text-sm font-mono text-accent">{c.rating > 0 ? `★ ${c.rating}` : "—"}</td>
                    <td className="px-3 py-4 text-center text-sm font-mono text-success">{c.revenue}</td>
                    <td className="px-3 py-4 flex justify-center">
                      <ProgressRing value={c.completionRate} size={36} strokeWidth={3}>
                        <span className="text-[8px] font-mono text-text-muted">{c.completionRate}%</span>
                      </ProgressRing>
                    </td>
                    <td className="px-3 py-4 text-center">
                      <span className={`px-2 py-0.5 rounded-pill text-[10px] font-mono ${c.status === "Published" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}`}>{c.status}</span>
                    </td>
                    <td className="px-3 py-4 text-center">
                      <button className="text-xs text-text-muted hover:text-accent transition-colors font-body">Edit →</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
