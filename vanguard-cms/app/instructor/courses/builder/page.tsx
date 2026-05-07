"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";
import DarkInput from "@/components/ui/DarkInput";
import LightBeamButton from "@/components/ui/LightBeamButton";
import Modal from "@/components/ui/Modal";

interface Module { id: string; title: string; lessons: Lesson[] }
interface Lesson { id: string; title: string; type: string; duration: string }

const lessonTypes = [
  { id: "video", icon: "▶", label: "Video" },
  { id: "text", icon: "≡", label: "Rich Text" },
  { id: "code", icon: "{ }", label: "Code Lab" },
  { id: "quiz", icon: "◇", label: "Quiz" },
  { id: "assignment", icon: "✎", label: "Assignment" },
  { id: "pdf", icon: "📄", label: "PDF" },
];

export default function CourseBuilderPage() {
  const [courseTitle, setCourseTitle] = useState("Advanced React Patterns");
  const [courseDesc, setCourseDesc] = useState("Master advanced React patterns.");
  const [modules, setModules] = useState<Module[]>([
    { id: "m1", title: "Getting Started", lessons: [
      { id: "l1", title: "Course Introduction", type: "video", duration: "8 min" },
      { id: "l2", title: "Development Setup", type: "text", duration: "5 min" },
    ]},
    { id: "m2", title: "Compound Components", lessons: [
      { id: "l3", title: "Pattern Overview", type: "video", duration: "18 min" },
      { id: "l4", title: "Building a Tabs Component", type: "code", duration: "25 min" },
    ]},
  ]);
  const [activeTab, setActiveTab] = useState<"structure" | "settings" | "pricing">("structure");
  const [showAddLesson, setShowAddLesson] = useState(false);
  const [selectedModuleIdx, setSelectedModuleIdx] = useState(0);
  const [dragItem, setDragItem] = useState<string | null>(null);

  const addModule = () => {
    setModules([...modules, { id: `m${Date.now()}`, title: `Module ${modules.length + 1}`, lessons: [] }]);
  };

  const addLesson = (type: string) => {
    const newLesson: Lesson = { id: `l${Date.now()}`, title: `New ${type} Lesson`, type, duration: "0 min" };
    setModules(modules.map((m, i) => i === selectedModuleIdx ? { ...m, lessons: [...m.lessons, newLesson] } : m));
    setShowAddLesson(false);
  };

  const deleteLesson = (mi: number, li: number) => {
    setModules(modules.map((m, i) => i === mi ? { ...m, lessons: m.lessons.filter((_, j) => j !== li) } : m));
  };

  const totalLessons = modules.reduce((a, m) => a + m.lessons.length, 0);

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="instructor" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          {/* Top bar */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-xs text-text-muted font-mono uppercase tracking-wider">Course Builder</p>
              <h1 className="text-2xl font-display font-bold text-text-primary mt-1">{courseTitle}</h1>
            </div>
            <div className="flex gap-3">
              <LightBeamButton size="sm" variant="ghost">Preview</LightBeamButton>
              <LightBeamButton size="sm" variant="ghost">Save Draft</LightBeamButton>
              <LightBeamButton size="sm">Publish →</LightBeamButton>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 mb-6 border-b border-[rgba(255,255,255,0.07)]">
            {(["structure", "settings", "pricing"] as const).map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`px-5 py-3 text-sm font-body capitalize relative transition-colors ${activeTab === tab ? "text-accent" : "text-text-muted hover:text-text-primary"}`}>
                {tab}
                {activeTab === tab && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
              </button>
            ))}
          </div>

          {activeTab === "structure" && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Module list */}
              <div className="lg:col-span-3 space-y-4">
                {modules.map((mod, mi) => (
                  <GlassCard key={mod.id} padding="none" hover={false}>
                    {/* Module header */}
                    <div className="flex items-center gap-3 p-4 border-b border-[rgba(255,255,255,0.05)]">
                      <span className="cursor-grab text-text-muted hover:text-text-primary">⋮⋮</span>
                      <input value={mod.title} onChange={(e) => setModules(modules.map((m, i) => i === mi ? { ...m, title: e.target.value } : m))}
                        className="bg-transparent font-display font-semibold text-text-primary focus:outline-none flex-1" />
                      <span className="text-xs text-text-muted font-mono">{mod.lessons.length} lessons</span>
                      <button className="text-xs text-text-muted hover:text-error transition-colors" onClick={() => setModules(modules.filter((_, i) => i !== mi))}>✕</button>
                    </div>
                    {/* Lessons */}
                    <div>
                      {mod.lessons.map((lesson, li) => (
                        <div key={lesson.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-elevated/50 transition-colors group"
                          draggable onDragStart={() => setDragItem(lesson.id)} onDragEnd={() => setDragItem(null)}>
                          <span className="cursor-grab text-text-muted/50 group-hover:text-text-muted text-xs">⋮⋮</span>
                          <span className={`w-7 h-7 rounded flex items-center justify-center text-[10px] font-mono ${
                            lesson.type === "video" ? "bg-brand-violet/10 text-brand-violet"
                            : lesson.type === "code" ? "bg-brand-cyan/10 text-brand-cyan"
                            : lesson.type === "quiz" ? "bg-accent/10 text-accent"
                            : "bg-elevated text-text-muted"
                          }`}>
                            {lessonTypes.find((t) => t.id === lesson.type)?.icon ?? "?"}
                          </span>
                          <input value={lesson.title} onChange={(e) => {
                            const updated = [...modules]; updated[mi].lessons[li].title = e.target.value; setModules(updated);
                          }} className="bg-transparent text-sm font-body text-text-primary focus:outline-none flex-1" />
                          <span className="text-[10px] text-text-muted font-mono uppercase">{lesson.type}</span>
                          <span className="text-[10px] text-text-muted">{lesson.duration}</span>
                          <button onClick={() => deleteLesson(mi, li)} className="opacity-0 group-hover:opacity-100 text-xs text-text-muted hover:text-error transition-all">✕</button>
                        </div>
                      ))}
                    </div>
                    {/* Add lesson */}
                    <button onClick={() => { setSelectedModuleIdx(mi); setShowAddLesson(true); }}
                      className="w-full px-4 py-2.5 text-xs text-text-muted hover:text-accent hover:bg-elevated/30 transition-colors border-t border-[rgba(255,255,255,0.05)] text-left">
                      + Add Lesson
                    </button>
                  </GlassCard>
                ))}
                <button onClick={addModule} className="w-full py-4 rounded-md border border-dashed border-[rgba(255,255,255,0.1)] text-sm text-text-muted hover:text-accent hover:border-accent transition-all">
                  + Add Module
                </button>
              </div>

              {/* Sidebar info */}
              <div className="space-y-4">
                <GlassCard hover={false}>
                  <h4 className="text-sm font-display font-semibold text-text-primary mb-3">Course Info</h4>
                  <div className="space-y-2 text-xs text-text-muted font-body">
                    <div className="flex justify-between"><span>Modules</span><span className="text-text-primary">{modules.length}</span></div>
                    <div className="flex justify-between"><span>Lessons</span><span className="text-text-primary">{totalLessons}</span></div>
                    <div className="flex justify-between"><span>Status</span><span className="text-warning">Draft</span></div>
                  </div>
                </GlassCard>
                <GlassCard hover={false}>
                  <h4 className="text-sm font-display font-semibold text-text-primary mb-3">Publish Checklist</h4>
                  <div className="space-y-2">
                    {[
                      { label: "Course title", done: courseTitle.length > 3 },
                      { label: "Description", done: courseDesc.length > 10 },
                      { label: "At least 1 module", done: modules.length > 0 },
                      { label: "At least 3 lessons", done: totalLessons >= 3 },
                      { label: "Thumbnail", done: false },
                      { label: "Pricing set", done: false },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center gap-2 text-xs font-body">
                        <span className={`w-4 h-4 rounded-full flex items-center justify-center text-[8px] ${item.done ? "bg-success text-white" : "border border-[rgba(255,255,255,0.15)] text-text-muted"}`}>
                          {item.done ? "✓" : ""}
                        </span>
                        <span className={item.done ? "text-text-secondary" : "text-text-muted"}>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="max-w-2xl space-y-6 animate-fade-in">
              <GlassCard hover={false}>
                <h3 className="font-display font-semibold text-lg text-text-primary mb-4">Basic Information</h3>
                <div className="space-y-4">
                  <DarkInput label="Course Title" value={courseTitle} onChange={(e) => setCourseTitle(e.target.value)} />
                  <div>
                    <label className="text-sm font-body text-text-secondary font-medium mb-1.5 block">Description</label>
                    <textarea value={courseDesc} onChange={(e) => setCourseDesc(e.target.value)}
                      className="w-full bg-subtle border border-[rgba(255,255,255,0.07)] rounded-sm px-4 py-3 text-sm text-text-primary font-body focus:outline-none focus:border-accent transition-all min-h-[120px] resize-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <DarkInput label="Language" value="English" readOnly />
                    <div>
                      <label className="text-sm font-body text-text-secondary font-medium mb-1.5 block">Difficulty</label>
                      <select className="w-full bg-subtle border border-[rgba(255,255,255,0.07)] rounded-sm px-4 py-3 text-sm text-text-primary font-body focus:outline-none focus:border-accent">
                        <option>Beginner</option><option>Intermediate</option><option selected>Advanced</option>
                      </select>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </div>
          )}

          {activeTab === "pricing" && (
            <div className="max-w-2xl space-y-6 animate-fade-in">
              <GlassCard hover={false}>
                <h3 className="font-display font-semibold text-lg text-text-primary mb-4">Pricing Model</h3>
                <div className="grid grid-cols-2 gap-3 mb-6">
                  {[{ id: "free", label: "Free", desc: "Open access" }, { id: "one_time", label: "One-time", desc: "Single payment" }, { id: "subscription", label: "Subscription", desc: "Monthly/annual" }, { id: "bundle", label: "Bundle", desc: "Part of a bundle" }].map((p) => (
                    <button key={p.id} className="p-4 rounded-md border border-[rgba(255,255,255,0.08)] text-left hover:border-accent transition-all">
                      <p className="text-sm font-display font-semibold text-text-primary">{p.label}</p>
                      <p className="text-[10px] text-text-muted">{p.desc}</p>
                    </button>
                  ))}
                </div>
                <DarkInput label="Price (USD)" type="number" placeholder="49.00" />
              </GlassCard>
            </div>
          )}
        </div>
      </div>

      {/* Add Lesson Modal */}
      <Modal isOpen={showAddLesson} onClose={() => setShowAddLesson(false)} title="Add Lesson" size="md">
        <p className="text-sm text-text-secondary font-body mb-4">Choose a lesson type:</p>
        <div className="grid grid-cols-3 gap-3">
          {lessonTypes.map((t) => (
            <button key={t.id} onClick={() => addLesson(t.id)}
              className="p-4 rounded-md border border-[rgba(255,255,255,0.08)] hover:border-accent hover:bg-accent/5 transition-all text-center">
              <span className="text-xl block mb-2">{t.icon}</span>
              <span className="text-xs font-display font-semibold text-text-primary">{t.label}</span>
            </button>
          ))}
        </div>
      </Modal>
    </div>
  );
}
