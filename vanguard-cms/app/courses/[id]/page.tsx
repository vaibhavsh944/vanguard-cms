"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";
import LightBeamButton from "@/components/ui/LightBeamButton";
import ProgressRing from "@/components/ui/ProgressRing";
import AvatarStack from "@/components/ui/AvatarStack";

const course = {
  title: "Advanced React Patterns",
  instructor: { name: "Sarah Chen", avatar: "", title: "Senior Engineer at Meta" },
  rating: 4.9, students: 2340, hours: 24, lessons: 42, difficulty: "Advanced",
  price: "Free", description: "Master advanced React patterns including compound components, render props, hooks composition, and performance optimization. Learn the patterns used by top engineering teams at scale.",
  tags: ["React", "TypeScript", "Patterns", "Performance"],
  progress: 72,
};

const modules = [
  { title: "Getting Started", lessons: [
    { id: "l1", title: "Course Introduction", type: "video", duration: "8 min", completed: true },
    { id: "l2", title: "Development Setup", type: "text", duration: "5 min", completed: true },
  ]},
  { title: "Compound Components", lessons: [
    { id: "l3", title: "Pattern Overview", type: "video", duration: "18 min", completed: true },
    { id: "l4", title: "Building a Tabs Component", type: "code", duration: "25 min", completed: true },
    { id: "l5", title: "Context-based Compound", type: "video", duration: "22 min", completed: false },
    { id: "l6", title: "Module Quiz", type: "quiz", duration: "15 min", completed: false },
  ]},
  { title: "Render Props & HOCs", lessons: [
    { id: "l7", title: "Render Props Deep Dive", type: "video", duration: "20 min", completed: false },
    { id: "l8", title: "HOC Composition", type: "text", duration: "12 min", completed: false },
    { id: "l9", title: "Practice Assignment", type: "assignment", duration: "45 min", completed: false },
  ]},
  { title: "Custom Hooks", lessons: [
    { id: "l10", title: "Hook Composition", type: "video", duration: "30 min", completed: false },
    { id: "l11", title: "Building useAsync", type: "code", duration: "20 min", completed: false },
    { id: "l12", title: "Final Assessment", type: "quiz", duration: "30 min", completed: false },
  ]},
];

const reviews = [
  { name: "Alex M.", rating: 5, text: "Transformed how I write React code. The compound components section alone was worth it.", date: "2 weeks ago" },
  { name: "Priya K.", rating: 5, text: "Best advanced React course I've taken. Practical, no fluff.", date: "1 month ago" },
  { name: "James W.", rating: 4, text: "Great content. Would love more exercises on custom hooks.", date: "1 month ago" },
];

const tabs = ["Curriculum", "Overview", "Reviews", "Q&A", "Resources"];
const typeIcons: Record<string, string> = { video: "▶", text: "≡", code: "{ }", quiz: "◇", assignment: "✎" };

export default function CourseDetailPage() {
  const [activeTab, setActiveTab] = useState("Curriculum");
  const [expandedModules, setExpandedModules] = useState<number[]>([0, 1]);

  const toggleModule = (i: number) => {
    setExpandedModules((prev) => prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]);
  };

  const totalLessons = modules.reduce((a, m) => a + m.lessons.length, 0);
  const completedLessons = modules.reduce((a, m) => a + m.lessons.filter((l) => l.completed).length, 0);

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="student" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          {/* Hero */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap gap-2 mb-3">
                {course.tags.map((t) => (
                  <span key={t} className="px-2.5 py-0.5 rounded-pill bg-elevated text-xs text-text-secondary font-mono">{t}</span>
                ))}
              </div>
              <h1 className="text-3xl font-display font-bold text-text-primary mb-3">{course.title}</h1>
              <p className="text-text-secondary font-body mb-4">{course.description}</p>
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-brand-violet flex items-center justify-center text-white text-xs font-bold">S</div>
                  <div>
                    <p className="text-sm font-body text-text-primary">{course.instructor.name}</p>
                    <p className="text-[10px] text-text-muted">{course.instructor.title}</p>
                  </div>
                </div>
                <span className="text-xs text-accent font-mono">★ {course.rating}</span>
                <span className="text-xs text-text-muted">{course.students.toLocaleString()} students</span>
                <span className="text-xs text-text-muted">{course.hours}h total</span>
              </div>
              <div className="flex gap-3">
                <LightBeamButton size="lg">Continue Learning</LightBeamButton>
                <LightBeamButton size="md" variant="ghost">AI Tutor</LightBeamButton>
              </div>
            </div>
            {/* Progress Card */}
            <GlassCard className="flex flex-col items-center justify-center text-center">
              <ProgressRing value={course.progress} size={100} strokeWidth={6}>
                <span className="text-2xl font-display font-bold text-accent">{course.progress}%</span>
              </ProgressRing>
              <p className="text-sm text-text-secondary font-body mt-4">{completedLessons} of {totalLessons} lessons</p>
              <div className="w-full h-1.5 bg-subtle rounded-full mt-3 overflow-hidden">
                <div className="h-full bg-accent rounded-full" style={{ width: `${course.progress}%` }} />
              </div>
              <p className="text-xs text-text-muted mt-2">Est. {Math.round((totalLessons - completedLessons) * 0.4)}h remaining</p>
            </GlassCard>
          </div>

          {/* Tabs */}
          <div className="border-b border-[rgba(255,255,255,0.07)] mb-6">
            <div className="flex gap-1">
              {tabs.map((tab) => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-5 py-3 text-sm font-body transition-colors relative ${activeTab === tab ? "text-accent" : "text-text-muted hover:text-text-primary"}`}>
                  {tab}
                  {activeTab === tab && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          {activeTab === "Curriculum" && (
            <div className="space-y-3 animate-fade-in">
              {modules.map((mod, mi) => (
                <GlassCard key={mi} padding="none" hover={false}>
                  <button onClick={() => toggleModule(mi)} className="w-full flex items-center justify-between p-4 text-left">
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-text-muted font-mono w-6">M{mi + 1}</span>
                      <h3 className="font-display font-semibold text-text-primary">{mod.title}</h3>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-text-muted">{mod.lessons.length} lessons</span>
                      <span className={`text-sm transition-transform ${expandedModules.includes(mi) ? "rotate-180" : ""}`}>▾</span>
                    </div>
                  </button>
                  {expandedModules.includes(mi) && (
                    <div className="border-t border-[rgba(255,255,255,0.05)]">
                      {mod.lessons.map((lesson) => (
                        <a key={lesson.id} href={`/courses/react-patterns/lessons/${lesson.id}`}
                          className="flex items-center gap-4 px-4 py-3 hover:bg-elevated transition-colors cursor-pointer group">
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${lesson.completed ? "bg-accent text-text-inverse" : "border border-[rgba(255,255,255,0.15)] text-text-muted"}`}>
                            {lesson.completed ? "✓" : typeIcons[lesson.type]}
                          </span>
                          <div className="flex-1">
                            <p className={`text-sm font-body ${lesson.completed ? "text-text-muted line-through" : "text-text-primary"}`}>{lesson.title}</p>
                          </div>
                          <span className="text-[10px] text-text-muted font-mono uppercase">{lesson.type}</span>
                          <span className="text-xs text-text-muted">{lesson.duration}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </GlassCard>
              ))}
            </div>
          )}

          {activeTab === "Reviews" && (
            <div className="space-y-4 animate-fade-in max-w-2xl">
              {reviews.map((r, i) => (
                <GlassCard key={i} hover={false}>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-full bg-brand-cyan flex items-center justify-center text-white text-xs font-bold">{r.name[0]}</div>
                    <div>
                      <p className="text-sm font-body text-text-primary font-semibold">{r.name}</p>
                      <p className="text-[10px] text-text-muted">{r.date}</p>
                    </div>
                    <span className="ml-auto text-xs text-accent font-mono">{"★".repeat(r.rating)}</span>
                  </div>
                  <p className="text-sm text-text-secondary font-body">{r.text}</p>
                </GlassCard>
              ))}
            </div>
          )}

          {(activeTab === "Overview" || activeTab === "Q&A" || activeTab === "Resources") && (
            <div className="text-center py-16 animate-fade-in">
              <p className="text-4xl mb-4">📚</p>
              <p className="text-text-secondary font-body">{activeTab} content coming soon.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
