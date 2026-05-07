"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";
import LightBeamButton from "@/components/ui/LightBeamButton";

/* ── PRD §8 Category 4: Live Learning ── */
const upcomingSessions = [
  { id: "ls1", title: "React Server Components Deep Dive", instructor: "Sarah Chen", date: "Today", time: "3:00 PM", duration: "1h 30m", students: 42, maxStudents: 50, course: "Advanced React Patterns", status: "starting-soon" as const, color: "#8b5cf6" },
  { id: "ls2", title: "Neural Networks Workshop", instructor: "Dr. Amir Khan", date: "Tomorrow", time: "10:00 AM", duration: "2h", students: 28, maxStudents: 40, course: "Machine Learning Foundations", status: "upcoming" as const, color: "#06b6d4" },
  { id: "ls3", title: "System Design Office Hours", instructor: "Alex Rivera", date: "Wed, May 10", time: "4:00 PM", duration: "1h", students: 15, maxStudents: 30, course: "System Design Masterclass", status: "upcoming" as const, color: "#10b981" },
];

const pastSessions = [
  { id: "ps1", title: "Hooks Masterclass", instructor: "Sarah Chen", date: "May 5", duration: "1h 15m", attendees: 38, recording: true, course: "Advanced React Patterns" },
  { id: "ps2", title: "Gradient Descent Lab", instructor: "Dr. Amir Khan", date: "May 3", duration: "2h", attendees: 31, recording: true, course: "Machine Learning Foundations" },
  { id: "ps3", title: "CAP Theorem Discussion", instructor: "Alex Rivera", date: "May 1", duration: "45m", attendees: 22, recording: false, course: "System Design Masterclass" },
];

const officeHours = [
  { instructor: "Sarah Chen", day: "Tue & Thu", time: "11:00 AM – 12:00 PM", nextSlot: "Tomorrow", color: "#8b5cf6" },
  { instructor: "Dr. Amir Khan", day: "Mon & Wed", time: "2:00 PM – 3:00 PM", nextSlot: "Monday", color: "#06b6d4" },
  { instructor: "Alex Rivera", day: "Fri", time: "10:00 AM – 11:30 AM", nextSlot: "Friday", color: "#10b981" },
];

export default function LiveSessionsPage() {
  const [tab, setTab] = useState<"upcoming" | "past" | "office-hours">("upcoming");

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="student" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-text-primary">Live Sessions</h1>
              <p className="text-text-secondary font-body mt-1">Join live classes, workshops, and office hours.</p>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-8 border-b border-[rgba(255,255,255,0.07)]">
            {(["upcoming", "past", "office-hours"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-5 py-3 text-sm font-body capitalize relative transition-colors ${tab === t ? "text-accent" : "text-text-muted hover:text-text-primary"}`}>
                {t.replace("-", " ")}
                {tab === t && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
              </button>
            ))}
          </div>

          {tab === "upcoming" && (
            <div className="space-y-4 animate-fade-in">
              {upcomingSessions.map((session) => (
                <GlassCard key={session.id} hover={false} className="flex items-center gap-6">
                  {/* Color bar */}
                  <div className="w-1.5 h-20 rounded-full shrink-0" style={{ background: session.color }} />
                  
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {session.status === "starting-soon" && (
                        <span className="flex items-center gap-1.5 text-[10px] font-mono text-brand-rose">
                          <span className="w-2 h-2 rounded-full bg-brand-rose animate-pulse" />STARTING SOON
                        </span>
                      )}
                      <span className="text-[10px] font-mono text-text-muted bg-elevated px-1.5 py-0.5 rounded">{session.course}</span>
                    </div>
                    <h3 className="text-base font-display font-semibold text-text-primary">{session.title}</h3>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-xs text-text-secondary font-body">{session.instructor}</span>
                      <span className="text-xs text-text-muted font-mono">{session.date} · {session.time}</span>
                      <span className="text-xs text-text-muted font-mono">{session.duration}</span>
                    </div>
                  </div>

                  {/* Capacity */}
                  <div className="text-center shrink-0">
                    <p className="text-sm font-mono text-text-primary">{session.students}/{session.maxStudents}</p>
                    <p className="text-[9px] text-text-muted font-mono">enrolled</p>
                    <div className="w-16 h-1 bg-subtle rounded-full mt-1.5 overflow-hidden">
                      <div className="h-full bg-accent rounded-full" style={{ width: `${(session.students / session.maxStudents) * 100}%` }} />
                    </div>
                  </div>

                  {/* Action */}
                  <LightBeamButton size="sm"
                    gradientColors={session.status === "starting-soon" ? ["#f43f5e", "#f59e0b", "#f43f5e"] : ["#8b5cf6", "#06b6d4", "#8b5cf6"]}>
                    {session.status === "starting-soon" ? "Join Now" : "Register"}
                  </LightBeamButton>
                </GlassCard>
              ))}
            </div>
          )}

          {tab === "past" && (
            <div className="space-y-3 animate-fade-in">
              {pastSessions.map((session) => (
                <GlassCard key={session.id} hover={false} padding="sm" className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-md bg-elevated flex items-center justify-center text-xs font-mono text-text-muted">
                    {session.recording ? "🎥" : "📋"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-body font-semibold text-text-primary">{session.title}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-text-muted font-body">{session.instructor}</span>
                      <span className="text-xs text-text-muted font-mono">{session.date} · {session.duration}</span>
                      <span className="text-xs text-text-muted font-mono">{session.attendees} attended</span>
                    </div>
                  </div>
                  {session.recording ? (
                    <button className="text-xs text-accent hover:underline font-body">Watch Recording →</button>
                  ) : (
                    <span className="text-xs text-text-muted font-body">No recording</span>
                  )}
                </GlassCard>
              ))}
            </div>
          )}

          {tab === "office-hours" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in">
              {officeHours.map((oh, i) => (
                <GlassCard key={i}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ background: oh.color }}>
                      {oh.instructor[0]}
                    </div>
                    <div>
                      <p className="text-sm font-body font-semibold text-text-primary">{oh.instructor}</p>
                      <p className="text-[10px] text-text-muted font-body">Instructor</p>
                    </div>
                  </div>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-text-muted">📅</span>
                      <span className="text-xs font-body text-text-secondary">{oh.day}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-text-muted">🕐</span>
                      <span className="text-xs font-body text-text-secondary">{oh.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-text-muted">➡️</span>
                      <span className="text-xs font-body text-accent">Next: {oh.nextSlot}</span>
                    </div>
                  </div>
                  <LightBeamButton size="sm" className="w-full">Book Slot</LightBeamButton>
                </GlassCard>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
