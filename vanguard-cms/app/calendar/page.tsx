"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";

const today = new Date();
const events = [
  { title: "React Patterns – Live Q&A", time: "10:00 AM", duration: "1h", type: "live", day: today.getDate(), color: "#8b5cf6" },
  { title: "ML Quiz Due", time: "11:59 PM", duration: "", type: "deadline", day: today.getDate() + 1, color: "#f43f5e" },
  { title: "System Design Lab", time: "2:00 PM", duration: "2h", type: "lab", day: today.getDate() + 2, color: "#06b6d4" },
  { title: "TypeScript Assignment Due", time: "5:00 PM", duration: "", type: "deadline", day: today.getDate() + 3, color: "#f59e0b" },
  { title: "Study Group: React", time: "4:00 PM", duration: "1h", type: "group", day: today.getDate() + 4, color: "#10b981" },
  { title: "Office Hours – Sarah Chen", time: "11:00 AM", duration: "30m", type: "office", day: today.getDate() + 5, color: "#a78b71" },
];

const typeIcons: Record<string, string> = { live: "●", deadline: "⏰", lab: "🔬", group: "👥", office: "🎓" };

function getDaysInMonth(y: number, m: number) { return new Date(y, m + 1, 0).getDate(); }
function getFirstDayOfWeek(y: number, m: number) { return new Date(y, m, 1).getDay(); }

export default function CalendarPage() {
  const [month, setMonth] = useState(today.getMonth());
  const [year, setYear] = useState(today.getFullYear());
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfWeek(year, month);
  const monthName = new Date(year, month).toLocaleString("default", { month: "long" });

  const prev = () => { if (month === 0) { setMonth(11); setYear(year - 1); } else setMonth(month - 1); };
  const next = () => { if (month === 11) { setMonth(0); setYear(year + 1); } else setMonth(month + 1); };

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="student" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Calendar */}
            <GlassCard hover={false} className="lg:col-span-2">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-display font-bold text-text-primary">{monthName} {year}</h2>
                <div className="flex gap-2">
                  <button onClick={prev} className="w-8 h-8 rounded-full hover:bg-elevated flex items-center justify-center text-text-muted hover:text-text-primary transition-colors">←</button>
                  <button onClick={() => { setMonth(today.getMonth()); setYear(today.getFullYear()); }} className="px-3 py-1 rounded-pill text-xs text-text-muted hover:text-accent transition-colors font-body">Today</button>
                  <button onClick={next} className="w-8 h-8 rounded-full hover:bg-elevated flex items-center justify-center text-text-muted hover:text-text-primary transition-colors">→</button>
                </div>
              </div>

              {/* Day headers */}
              <div className="grid grid-cols-7 gap-1 mb-2">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                  <div key={d} className="text-center text-[10px] text-text-muted font-mono uppercase py-2">{d}</div>
                ))}
              </div>

              {/* Days */}
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDay }).map((_, i) => <div key={`e-${i}`} />)}
                {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                  const isToday = day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
                  const dayEvents = events.filter((e) => e.day === day);
                  return (
                    <div key={day} className={`min-h-[80px] p-1.5 rounded-md border transition-colors cursor-pointer ${isToday ? "border-accent bg-accent/5" : "border-transparent hover:border-[rgba(255,255,255,0.1)] hover:bg-elevated/30"}`}>
                      <span className={`text-xs font-mono block mb-1 ${isToday ? "text-accent font-bold" : "text-text-muted"}`}>{day}</span>
                      {dayEvents.slice(0, 2).map((e, ei) => (
                        <div key={ei} className="px-1.5 py-0.5 rounded text-[9px] font-body truncate mb-0.5" style={{ background: `${e.color}20`, color: e.color }}>{e.title}</div>
                      ))}
                      {dayEvents.length > 2 && <span className="text-[8px] text-text-muted">+{dayEvents.length - 2} more</span>}
                    </div>
                  );
                })}
              </div>
            </GlassCard>

            {/* Upcoming */}
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-lg text-text-primary">Upcoming</h3>
              {events.map((e, i) => (
                <GlassCard key={i} padding="sm" hover={false} className="flex items-start gap-3">
                  <div className="w-1.5 h-10 rounded-full shrink-0 mt-0.5" style={{ background: e.color }} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-body text-text-primary font-medium">{e.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] text-text-muted font-mono">{e.time}</span>
                      {e.duration && <span className="text-[10px] text-text-muted">· {e.duration}</span>}
                    </div>
                  </div>
                  <span className="text-sm shrink-0">{typeIcons[e.type]}</span>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
