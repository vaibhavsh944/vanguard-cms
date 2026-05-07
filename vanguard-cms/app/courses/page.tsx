"use client";

import React from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";
import ProgressRing from "@/components/ui/ProgressRing";

const myCourses = [
  { title: "Advanced React Patterns", instructor: "Sarah Chen", progress: 72, lastAccessed: "Today", lessons: 42, completed: 30, color: "#8b5cf6", nextLesson: "Context-based Compound" },
  { title: "Machine Learning Foundations", instructor: "Dr. Amir Khan", progress: 45, lastAccessed: "Yesterday", lessons: 56, completed: 25, color: "#06b6d4", nextLesson: "Neural Networks Intro" },
  { title: "System Design Masterclass", instructor: "Alex Rivera", progress: 100, lastAccessed: "2 weeks ago", lessons: 38, completed: 38, color: "#10b981", nextLesson: "— Completed" },
  { title: "TypeScript Deep Dive", instructor: "Priya Patel", progress: 20, lastAccessed: "3 days ago", lessons: 30, completed: 6, color: "#f59e0b", nextLesson: "Advanced Types" },
];

export default function CoursesPage() {
  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="student" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-text-primary">My Courses</h1>
              <p className="text-text-secondary font-body mt-1">{myCourses.length} enrolled courses</p>
            </div>
            <div className="flex gap-2">
              {["All", "Active", "Completed"].map((tab, i) => (
                <button key={tab} className={`px-4 py-2 rounded-pill text-xs font-body transition-all ${i === 0 ? "bg-accent text-text-inverse" : "text-text-muted hover:text-text-primary"}`}>
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {myCourses.map((course) => (
              <a key={course.title} href={`/courses/${course.title.toLowerCase().replace(/\s+/g, "-")}`}>
                <GlassCard className="group cursor-pointer flex items-center gap-6">
                  {/* Color bar */}
                  <div className="w-1.5 h-16 rounded-full shrink-0" style={{ background: course.color }} />

                  {/* Thumbnail */}
                  <div className="w-20 h-16 rounded-md shrink-0 flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg, ${course.color}33, #14141400)` }}>
                    <span className="text-2xl">{course.progress === 100 ? "✅" : "📚"}</span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-semibold text-text-primary group-hover:text-accent transition-colors truncate">
                      {course.title}
                    </h3>
                    <p className="text-xs text-text-muted font-body mt-0.5">{course.instructor}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex-1 max-w-xs">
                        <div className="w-full h-1.5 bg-subtle rounded-full overflow-hidden">
                          <div className="h-full rounded-full transition-all duration-500" style={{ width: `${course.progress}%`, background: course.color }} />
                        </div>
                      </div>
                      <span className="text-xs font-mono" style={{ color: course.color }}>{course.progress}%</span>
                    </div>
                  </div>

                  {/* Next lesson */}
                  <div className="hidden lg:block text-right shrink-0">
                    <p className="text-[10px] text-text-muted font-mono uppercase">Next Up</p>
                    <p className="text-xs text-text-secondary font-body mt-0.5">{course.nextLesson}</p>
                    <p className="text-[10px] text-text-muted mt-1">Last: {course.lastAccessed}</p>
                  </div>

                  {/* Progress Ring */}
                  <div className="shrink-0">
                    <ProgressRing value={course.progress} size={48} strokeWidth={3} color={course.color}>
                      <span className="text-[9px] font-mono text-text-muted">{course.completed}/{course.lessons}</span>
                    </ProgressRing>
                  </div>

                  {/* Arrow */}
                  <span className="text-text-muted group-hover:text-accent transition-colors shrink-0">→</span>
                </GlassCard>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
