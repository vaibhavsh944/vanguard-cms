"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import ProgressRing from "@/components/ui/ProgressRing";
import LightBeamButton from "@/components/ui/LightBeamButton";
import GlassCard from "@/components/ui/GlassCard";

/* ── Demo curriculum (PRD §6.6) ── */
const curriculum = [
  {
    module: "Getting Started",
    lessons: [
      { id: "intro", title: "Course Introduction", type: "video", duration: "8 min", completed: true },
      { id: "setup", title: "Development Setup", type: "text", duration: "5 min", completed: true },
    ],
  },
  {
    module: "Compound Components",
    lessons: [
      { id: "overview", title: "Pattern Overview", type: "video", duration: "18 min", completed: true },
      { id: "tabs", title: "Building a Tabs Component", type: "code", duration: "25 min", completed: false },
      { id: "quiz-1", title: "Module Quiz", type: "quiz", duration: "10 min", completed: false },
    ],
  },
  {
    module: "Render Props",
    lessons: [
      { id: "render-intro", title: "What Are Render Props?", type: "video", duration: "14 min", completed: false },
      { id: "render-lab", title: "Build a Toggle Component", type: "code", duration: "20 min", completed: false },
    ],
  },
];

const allLessons = curriculum.flatMap((m) => m.lessons);
const completedCount = allLessons.filter((l) => l.completed).length;
const progressPct = Math.round((completedCount / allLessons.length) * 100);

const typeIcons: Record<string, string> = { video: "▶", text: "≡", code: "{ }", quiz: "◇", assignment: "✎", pdf: "📄" };
const typeColors: Record<string, string> = {
  video: "bg-brand-violet/15 text-brand-violet",
  text: "bg-elevated text-text-muted",
  code: "bg-brand-cyan/15 text-brand-cyan",
  quiz: "bg-accent/15 text-accent",
  assignment: "bg-brand-amber/15 text-brand-amber",
  pdf: "bg-elevated text-text-muted",
};

/* ── Notes panel data ── */
const sampleNotes = [
  { time: "2:34", text: "Key insight: compound components share implicit state" },
  { time: "5:12", text: "Context.Provider wraps children" },
];

export default function LessonViewerPage() {
  const [sidePanel, setSidePanel] = useState<"curriculum" | "notes" | "resources" | null>("curriculum");
  const [currentLessonIdx, setCurrentLessonIdx] = useState(3); // "Building a Tabs Component"
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [notes, setNotes] = useState(sampleNotes);
  const [newNote, setNewNote] = useState("");
  const [showAI, setShowAI] = useState(false);

  const currentLesson = allLessons[currentLessonIdx];
  const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];

  const goNext = () => { if (currentLessonIdx < allLessons.length - 1) setCurrentLessonIdx(currentLessonIdx + 1); };
  const goPrev = () => { if (currentLessonIdx > 0) setCurrentLessonIdx(currentLessonIdx - 1); };

  /* Keyboard shortcuts (PRD §6.6) */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === " ") { e.preventDefault(); setPlaying((p) => !p); }
      if (e.key === "f" || e.key === "F") { /* fullscreen placeholder */ }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  return (
    <div className="flex flex-col h-screen bg-base overflow-hidden">
      {/* ── Top Bar ── */}
      <header className="h-14 bg-surface border-b border-[rgba(255,255,255,0.07)] flex items-center justify-between px-4 shrink-0 z-20">
        <div className="flex items-center gap-3">
          <Link href="/courses/react-patterns" className="text-text-muted hover:text-text-primary transition-colors text-sm">
            ← Back
          </Link>
          <span className="text-[rgba(255,255,255,0.15)]">|</span>
          <span className="text-sm font-body text-text-secondary truncate max-w-xs">Advanced React Patterns</span>
          <span className="text-[rgba(255,255,255,0.15)]">›</span>
          <span className="text-sm font-body text-text-primary font-medium truncate max-w-xs">{currentLesson.title}</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs text-text-muted font-mono">{progressPct}%</span>
            <div className="w-24 h-1.5 bg-subtle rounded-full overflow-hidden">
              <div className="h-full bg-accent rounded-full transition-all duration-500" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
          <Link href="/courses/react-patterns" className="w-8 h-8 rounded-full hover:bg-elevated flex items-center justify-center text-text-muted hover:text-text-primary transition-colors">✕</Link>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* ── Main Content Area ── */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Video / Content area */}
          <div className="flex-1 relative bg-[#050505] flex items-center justify-center overflow-hidden">
            {currentLesson.type === "video" ? (
              <>
                {/* Simulated dark video player (PRD §6.6 — Video.js dark skin) */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[rgba(0,0,0,0.6)]" />
                <div className="text-center relative z-10">
                  <button onClick={() => setPlaying(!playing)}
                    className="w-20 h-20 rounded-full bg-accent/20 backdrop-blur flex items-center justify-center hover:bg-accent/30 transition-all group">
                    <span className="text-3xl text-accent group-hover:scale-110 transition-transform">
                      {playing ? "⏸" : "▶"}
                    </span>
                  </button>
                  <p className="text-sm text-text-muted font-mono mt-4">{currentLesson.title}</p>
                </div>
                {/* Player controls bar */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[rgba(0,0,0,0.8)] to-transparent p-4">
                  {/* Progress bar */}
                  <div className="w-full h-1 bg-[rgba(255,255,255,0.15)] rounded-full mb-3 cursor-pointer group">
                    <div className="h-full bg-accent rounded-full relative" style={{ width: "35%" }}>
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <button onClick={() => setPlaying(!playing)} className="text-text-primary hover:text-accent transition-colors">
                        {playing ? "⏸" : "▶"}
                      </button>
                      <span className="text-xs text-text-muted font-mono">3:24 / {currentLesson.duration}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      {/* Speed selector */}
                      <div className="relative group/speed">
                        <button className="text-xs font-mono text-text-muted hover:text-accent transition-colors px-2 py-1">{speed}×</button>
                        <div className="absolute bottom-full right-0 mb-2 bg-surface border border-[rgba(255,255,255,0.1)] rounded-md p-1 hidden group-hover/speed:block">
                          {speeds.map((s) => (
                            <button key={s} onClick={() => setSpeed(s)}
                              className={`block w-full text-left px-3 py-1 text-xs font-mono rounded ${speed === s ? "text-accent bg-accent/10" : "text-text-muted hover:text-text-primary"}`}>
                              {s}×
                            </button>
                          ))}
                        </div>
                      </div>
                      <button className="text-text-muted hover:text-text-primary transition-colors text-xs" title="Picture-in-Picture">PiP</button>
                      <button className="text-text-muted hover:text-text-primary transition-colors text-xs" title="Captions">CC</button>
                      <button className="text-text-muted hover:text-text-primary transition-colors text-xs" title="Fullscreen">⛶</button>
                    </div>
                  </div>
                </div>
              </>
            ) : currentLesson.type === "code" ? (
              /* Code editor placeholder (PRD §6.6 — CodeMirror 6) */
              <div className="w-full h-full flex flex-col">
                <div className="h-10 bg-elevated flex items-center px-4 border-b border-[rgba(255,255,255,0.07)]">
                  <span className="text-xs font-mono text-text-muted">tabs-component.tsx</span>
                  <span className="ml-auto">
                    <button className="px-3 py-1 bg-accent text-text-inverse text-xs font-mono rounded">▶ Run</button>
                  </span>
                </div>
                <div className="flex-1 p-6 font-mono text-sm text-text-primary overflow-auto">
                  <pre className="text-brand-cyan">{"import"}</pre>
                  <pre>{" React, { useState, createContext, useContext }"}</pre>
                  <pre className="text-brand-cyan">{"from"}</pre>
                  <pre className="text-brand-amber">{" 'react';"}</pre>
                  <pre className="mt-3 text-text-muted">{"// Create the Tabs context"}</pre>
                  <pre><span className="text-brand-violet">const</span> TabsContext = <span className="text-brand-cyan">createContext</span>({"{"}</pre>
                  <pre>  activeIndex: <span className="text-brand-amber">0</span>,</pre>
                  <pre>  setActiveIndex: (<span className="text-text-muted">_: number</span>) =&gt; {"{}"},</pre>
                  <pre>{"});"}</pre>
                  <pre className="mt-3 text-text-muted">{"// Your code here..."}</pre>
                  <pre className="mt-6 text-text-muted">{"// ─── Test Cases ───"}</pre>
                  <pre className="text-success">{"✓ Tab renders correctly"}</pre>
                  <pre className="text-success">{"✓ Clicking tab changes active index"}</pre>
                  <pre className="text-error">{"✕ Tab panel content updates (not implemented)"}</pre>
                </div>
              </div>
            ) : currentLesson.type === "text" ? (
              /* Rich text lesson (PRD §6.6 — reading mode) */
              <div className="max-w-2xl mx-auto py-12 px-8 overflow-y-auto h-full">
                <h1 className="text-3xl font-display font-bold text-text-primary mb-6">{currentLesson.title}</h1>
                <div className="prose prose-invert font-body text-text-secondary leading-relaxed space-y-4">
                  <p>Compound components is a pattern where components are used together to share implicit state between them.</p>
                  <p>Think about <code className="bg-elevated px-1.5 py-0.5 rounded text-accent text-sm">&lt;select&gt;</code> and <code className="bg-elevated px-1.5 py-0.5 rounded text-accent text-sm">&lt;option&gt;</code> — they only work together because select manages state that option consumes.</p>
                  <blockquote className="border-l-2 border-accent pl-4 italic text-text-primary/80">
                    &ldquo;The compound component pattern enables you to build components with an expressive and flexible API.&rdquo;
                  </blockquote>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <span className="text-4xl mb-4 block">{typeIcons[currentLesson.type] ?? "?"}</span>
                <p className="text-text-secondary font-body">{currentLesson.title}</p>
              </div>
            )}
          </div>

          {/* Bottom nav (PRD §6.6) */}
          <div className="h-16 bg-surface border-t border-[rgba(255,255,255,0.07)] flex items-center justify-between px-6 shrink-0">
            <button onClick={goPrev} disabled={currentLessonIdx === 0}
              className="text-sm font-body text-text-secondary hover:text-text-primary disabled:opacity-30 transition-colors">
              ← Previous Lesson
            </button>
            <LightBeamButton size="sm" onClick={goNext}>
              Mark Complete &amp; Next →
            </LightBeamButton>
          </div>
        </div>

        {/* ── Right Side Panel (320px, collapsible — PRD §6.6) ── */}
        {sidePanel && (
          <aside className="w-80 bg-surface border-l border-[rgba(255,255,255,0.07)] flex flex-col shrink-0 overflow-hidden">
            {/* Panel tabs */}
            <div className="flex border-b border-[rgba(255,255,255,0.07)] shrink-0">
              {(["curriculum", "notes", "resources"] as const).map((tab) => (
                <button key={tab} onClick={() => setSidePanel(tab)}
                  className={`flex-1 py-3 text-xs font-body capitalize transition-colors relative ${sidePanel === tab ? "text-accent" : "text-text-muted hover:text-text-primary"}`}>
                  {tab}
                  {sidePanel === tab && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
                </button>
              ))}
              <button onClick={() => setSidePanel(null)} className="px-3 text-text-muted hover:text-text-primary text-xs">✕</button>
            </div>

            {/* Panel content */}
            <div className="flex-1 overflow-y-auto">
              {sidePanel === "curriculum" && (
                <div className="py-2">
                  {curriculum.map((mod, mi) => (
                    <div key={mi}>
                      <div className="px-4 py-2 flex items-center justify-between">
                        <span className="text-xs font-display font-semibold text-text-secondary uppercase tracking-wider">{mod.module}</span>
                        <span className="text-[10px] font-mono text-text-muted">{mod.lessons.filter((l) => l.completed).length}/{mod.lessons.length}</span>
                      </div>
                      {mod.lessons.map((lesson) => {
                        const globalIdx = allLessons.indexOf(lesson);
                        const isCurrent = globalIdx === currentLessonIdx;
                        return (
                          <button key={lesson.id} onClick={() => setCurrentLessonIdx(globalIdx)}
                            className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors ${isCurrent ? "bg-accent/10 border-l-2 border-accent" : "hover:bg-elevated/50 border-l-2 border-transparent"}`}>
                            <span className={`w-5 h-5 rounded-full text-[9px] flex items-center justify-center shrink-0 ${lesson.completed ? "bg-success text-white" : "border border-[rgba(255,255,255,0.15)]"}`}>
                              {lesson.completed ? "✓" : ""}
                            </span>
                            <div className="flex-1 min-w-0">
                              <p className={`text-xs font-body truncate ${isCurrent ? "text-accent font-semibold" : "text-text-primary"}`}>{lesson.title}</p>
                              <p className="text-[10px] text-text-muted">{lesson.duration}</p>
                            </div>
                            <span className={`w-5 h-5 rounded flex items-center justify-center text-[8px] font-mono ${typeColors[lesson.type]}`}>
                              {typeIcons[lesson.type]}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              )}

              {sidePanel === "notes" && (
                <div className="p-4 space-y-3">
                  {notes.map((n, i) => (
                    <div key={i} className="p-3 bg-elevated rounded-md">
                      <span className="text-[10px] font-mono text-accent">{n.time}</span>
                      <p className="text-xs font-body text-text-primary mt-1">{n.text}</p>
                    </div>
                  ))}
                  <div className="flex gap-2 mt-4">
                    <input value={newNote} onChange={(e) => setNewNote(e.target.value)}
                      onKeyDown={(e) => { if (e.key === "Enter" && newNote.trim()) { setNotes([...notes, { time: "3:24", text: newNote }]); setNewNote(""); } }}
                      placeholder="Add a note..." className="flex-1 bg-subtle border border-[rgba(255,255,255,0.07)] rounded px-3 py-2 text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent" />
                    <button onClick={() => { if (newNote.trim()) { setNotes([...notes, { time: "3:24", text: newNote }]); setNewNote(""); } }}
                      className="px-3 py-2 bg-accent text-text-inverse text-xs rounded font-body">+</button>
                  </div>
                </div>
              )}

              {sidePanel === "resources" && (
                <div className="p-4 space-y-3">
                  {[
                    { name: "Slides — Compound Components.pdf", size: "2.4 MB", icon: "📄" },
                    { name: "Starter Code.zip", size: "180 KB", icon: "📦" },
                    { name: "React Docs — Context API", size: "Link", icon: "🔗" },
                  ].map((r, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 bg-elevated rounded-md hover:bg-[rgba(255,255,255,0.06)] transition-colors cursor-pointer">
                      <span className="text-xl">{r.icon}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-body text-text-primary truncate">{r.name}</p>
                        <p className="text-[10px] text-text-muted">{r.size}</p>
                      </div>
                      <span className="text-xs text-accent">↓</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </aside>
        )}

        {/* Toggle side panel if closed */}
        {!sidePanel && (
          <button onClick={() => setSidePanel("curriculum")}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-16 bg-surface border border-[rgba(255,255,255,0.07)] rounded-l-md flex items-center justify-center text-text-muted hover:text-accent transition-colors z-10">
            ‹
          </button>
        )}
      </div>

      {/* ── Floating AI Tutor Button (PRD §6.6) ── */}
      <button onClick={() => setShowAI(!showAI)}
        className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-gold/20 backdrop-blur-xl border border-gold/30 flex items-center justify-center text-gold hover:bg-gold/30 hover:scale-110 transition-all z-50 shadow-lg shadow-gold/10">
        <span className="text-xl">◎</span>
      </button>

      {/* AI Chat Overlay */}
      {showAI && (
        <div className="fixed bottom-24 right-6 w-96 h-[480px] bg-surface border border-[rgba(255,255,255,0.1)] rounded-lg shadow-2xl z-50 flex flex-col overflow-hidden animate-slide-in">
          <div className="h-12 flex items-center justify-between px-4 border-b border-[rgba(255,255,255,0.07)] shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-gold text-sm">◎</span>
              <span className="text-sm font-display font-bold text-text-primary">AI Tutor</span>
            </div>
            <button onClick={() => setShowAI(false)} className="text-text-muted hover:text-text-primary text-xs">✕</button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            <div className="flex justify-start">
              <div className="bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] rounded-lg rounded-bl-sm px-3 py-2 max-w-[280px]">
                <p className="text-xs font-body text-text-primary">Hi! I can help you with this lesson on compound components. What would you like to know?</p>
              </div>
            </div>
          </div>
          <div className="p-3 border-t border-[rgba(255,255,255,0.07)] shrink-0">
            <div className="flex gap-2">
              <input placeholder="Ask about this lesson..." className="flex-1 bg-subtle border border-[rgba(255,255,255,0.07)] rounded-pill px-3 py-2 text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent" />
              <button className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-text-inverse text-xs">→</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
