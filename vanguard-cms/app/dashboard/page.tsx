"use client";

import React from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import StatTile from "@/components/ui/StatTile";
import GlassCard from "@/components/ui/GlassCard";
import ProgressRing from "@/components/ui/ProgressRing";
import LightBeamButton from "@/components/ui/LightBeamButton";

const courses = [
  { title: "Advanced React Patterns", progress: 72, instructor: "Sarah Chen", due: "3 days", tag: "Mandatory" },
  { title: "Machine Learning Foundations", progress: 45, instructor: "Dr. Amir Khan", due: "1 week", tag: "Recommended" },
  { title: "System Design Masterclass", progress: 90, instructor: "Alex Rivera", due: "Tomorrow", tag: "Mandatory" },
  { title: "TypeScript Deep Dive", progress: 20, instructor: "Priya Patel", due: "2 weeks", tag: "Elective" },
];

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const studyHours = [3.5, 2, 4.5, 1.5, 5, 3, 0];
const maxHours = Math.max(...studyHours);

const lessons = [
  { title: "React Server Components", time: "10:00 AM", duration: "45 min", type: "Video", instructor: "Sarah Chen" },
  { title: "Neural Networks Intro", time: "2:00 PM", duration: "60 min", type: "Live", instructor: "Dr. Khan" },
  { title: "Load Balancing Patterns", time: "4:30 PM", duration: "30 min", type: "Text", instructor: "Alex Rivera" },
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="student" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          {/* Stat Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatTile label="Courses Enrolled" value="8" trend={{ value: 12, direction: "up" }} tint="rgba(196,255,0,0.06)" />
            <StatTile label="Hours Learned" value="142" trend={{ value: 8, direction: "up" }} tint="rgba(245,158,11,0.06)" />
            <StatTile label="Tests Passed" value="23" trend={{ value: 15, direction: "up" }} tint="rgba(74,222,128,0.06)" />
            <StatTile label="Average Score" value="87%" trend={{ value: 3, direction: "up" }} tint="rgba(139,92,246,0.06)" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Weekly Progress Chart */}
            <GlassCard className="lg:col-span-2">
              <h3 className="font-display font-semibold text-lg text-text-primary mb-6">Weekly Progress</h3>
              <div className="flex items-end gap-3 h-40">
                {weekDays.map((day, i) => {
                  const h = studyHours[i];
                  const isToday = i === new Date().getDay() - 1;
                  return (
                    <div key={day} className="flex-1 flex flex-col items-center gap-2">
                      <span className="text-[10px] text-text-muted font-mono">{h}h</span>
                      <div className="w-full relative" style={{ height: `${(h / maxHours) * 100}%`, minHeight: 4 }}>
                        <div className={`absolute inset-0 rounded-t-sm transition-all duration-500 ${isToday ? "bg-accent" : "bg-subtle"}`} />
                      </div>
                      <span className={`text-xs font-mono ${isToday ? "text-accent font-bold" : "text-text-muted"}`}>{day}</span>
                    </div>
                  );
                })}
              </div>
            </GlassCard>

            {/* AI Tutor Quick Access */}
            <GlassCard>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
                  <span className="text-gold text-sm">◎</span>
                </div>
                <span className="font-display font-bold text-sm text-text-primary">AI Tutor</span>
              </div>
              <div className="space-y-3 mb-4">
                {["How do React hooks work?", "Explain gradient descent", "What is CAP theorem?"].map((q, i) => (
                  <div key={i} className="p-2.5 rounded bg-elevated text-xs text-text-secondary font-body truncate">{q}</div>
                ))}
              </div>
              <LightBeamButton size="sm" className="w-full">Open Chat →</LightBeamButton>
            </GlassCard>
          </div>

          {/* My Courses */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-semibold text-lg text-text-primary">My Courses</h3>
              <div className="flex gap-2">
                {["All", "Mandatory", "Completed", "Recommended"].map((tab, i) => (
                  <button key={tab} className={`px-3 py-1.5 rounded-pill text-xs font-body transition-colors ${i === 0 ? "bg-accent text-text-inverse" : "text-text-muted hover:text-text-primary"}`}>{tab}</button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {courses.map((c) => (
                <GlassCard key={c.title} className="group cursor-pointer">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-pill ${c.tag === "Mandatory" ? "bg-brand-rose/10 text-brand-rose" : c.tag === "Recommended" ? "bg-brand-violet/10 text-brand-violet" : "bg-elevated text-text-muted"}`}>{c.tag}</span>
                      <h4 className="font-display font-semibold text-base text-text-primary mt-2">{c.title}</h4>
                      <p className="text-xs text-text-muted font-body mt-1">{c.instructor}</p>
                    </div>
                    <ProgressRing value={c.progress} size={56} strokeWidth={4}>
                      <span className="text-xs font-mono text-accent">{c.progress}%</span>
                    </ProgressRing>
                  </div>
                  {/* Progress bar */}
                  <div className="w-full h-1 bg-subtle rounded-full overflow-hidden">
                    <div className="h-full bg-accent rounded-full transition-all duration-500" style={{ width: `${c.progress}%` }} />
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-text-muted font-body">Due: {c.due}</span>
                    <span className="text-xs text-accent font-body opacity-0 group-hover:opacity-100 transition-opacity">Continue →</span>
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>

          {/* Upcoming Lessons + Achievements */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">
            {/* Upcoming */}
            <div className="lg:col-span-2">
              <h3 className="font-display font-semibold text-lg text-text-primary mb-4">Upcoming Lessons</h3>
              {/* Day strip */}
              <div className="flex gap-2 mb-4">
                {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d, i) => {
                  const date = new Date(); date.setDate(date.getDate() - date.getDay() + i + 1);
                  const isToday = date.toDateString() === new Date().toDateString();
                  return (
                    <div key={d} className={`flex flex-col items-center gap-1 px-3 py-2 rounded-md transition-colors ${isToday ? "bg-accent text-text-inverse" : "text-text-muted"}`}>
                      <span className="text-[10px] font-mono uppercase">{d}</span>
                      <span className="text-sm font-display font-bold">{date.getDate()}</span>
                    </div>
                  );
                })}
              </div>
              <div className="space-y-3">
                {lessons.map((l, i) => (
                  <GlassCard key={i} hover={false} padding="sm" className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-md bg-elevated flex items-center justify-center text-xs font-mono text-accent">{l.type === "Live" ? "●" : l.type === "Video" ? "▶" : "≡"}</div>
                    <div className="flex-1">
                      <h4 className="text-sm font-body font-medium text-text-primary">{l.title}</h4>
                      <p className="text-xs text-text-muted font-body">{l.instructor}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-text-primary font-mono">{l.time}</p>
                      <p className="text-[10px] text-text-muted">{l.duration}</p>
                    </div>
                    {l.type === "Live" && <span className="w-2 h-2 rounded-full bg-brand-rose animate-pulse" />}
                  </GlassCard>
                ))}
              </div>
            </div>

            {/* Achievements */}
            <GlassCard>
              <h3 className="font-display font-semibold text-lg text-text-primary mb-4">Achievements</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">🔥</span>
                  <div>
                    <p className="text-sm font-body text-text-primary font-semibold">7-Day Streak</p>
                    <p className="text-xs text-text-muted">Keep it going!</p>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-text-secondary font-body">XP: 2,340</span>
                    <span className="text-accent font-mono">Level 12</span>
                  </div>
                  <div className="w-full h-2 bg-subtle rounded-full overflow-hidden">
                    <div className="h-full bg-accent rounded-full" style={{ width: "68%" }} />
                  </div>
                </div>
                <div className="flex gap-2">
                  {["🏆", "⚡", "📖", "🎯", "💎"].map((b, i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-elevated flex items-center justify-center text-lg hover:scale-110 transition-transform cursor-pointer" title="Badge">{b}</div>
                  ))}
                </div>
                <p className="text-xs text-text-muted font-body">Leaderboard: <span className="text-accent font-semibold">#24</span> of 12,000</p>
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
