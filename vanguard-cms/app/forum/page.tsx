"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";
import LightBeamButton from "@/components/ui/LightBeamButton";

/* ── PRD §8 Category 7: Forums & Q&A ── */
const categories = ["All", "General", "React", "Machine Learning", "System Design", "TypeScript"];

const threads = [
  { id: "t1", title: "How to handle race conditions in useEffect?", author: "Alex Rivera", avatar: "A", color: "#06b6d4", category: "React", replies: 12, views: 234, votes: 18, lastReply: "10 min ago", solved: true, pinned: true },
  { id: "t2", title: "Best resources for learning gradient descent from scratch", author: "Priya Mehta", avatar: "P", color: "#10b981", category: "Machine Learning", replies: 8, views: 156, votes: 14, lastReply: "1 hour ago", solved: false, pinned: false },
  { id: "t3", title: "CAP theorem explained — when to choose AP vs CP?", author: "James Lee", avatar: "J", color: "#f59e0b", category: "System Design", replies: 15, views: 312, votes: 22, lastReply: "2 hours ago", solved: true, pinned: false },
  { id: "t4", title: "TypeScript generics — when to use extends vs constraints", author: "Sarah Chen", avatar: "S", color: "#8b5cf6", category: "TypeScript", replies: 6, views: 98, votes: 9, lastReply: "5 hours ago", solved: false, pinned: false },
  { id: "t5", title: "Study Group: Weekly React challenges — anyone interested?", author: "Maria Garcia", avatar: "M", color: "#f43f5e", category: "General", replies: 24, views: 420, votes: 31, lastReply: "30 min ago", solved: false, pinned: true },
  { id: "t6", title: "Understanding transformer attention mechanism", author: "Dr. Amir Khan", avatar: "D", color: "#a78b71", category: "Machine Learning", replies: 19, views: 567, votes: 45, lastReply: "3 hours ago", solved: true, pinned: false },
];

export default function ForumPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [sort, setSort] = useState<"recent" | "popular" | "unanswered">("recent");

  const filtered = activeCategory === "All" ? threads : threads.filter((t) => t.category === activeCategory);

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="student" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-display font-bold text-text-primary">Discussion Forum</h1>
              <p className="text-text-secondary font-body mt-1">Ask questions, share knowledge, connect with peers.</p>
            </div>
            <LightBeamButton size="sm">+ New Thread</LightBeamButton>
          </div>

          {/* Search + Filters */}
          <div className="flex items-center gap-4 mb-6">
            <input placeholder="Search discussions..." className="flex-1 bg-subtle border border-[rgba(255,255,255,0.07)] rounded-pill px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent max-w-md" />
            <div className="flex gap-2">
              {(["recent", "popular", "unanswered"] as const).map((s) => (
                <button key={s} onClick={() => setSort(s)}
                  className={`px-3 py-1.5 rounded-pill text-xs font-body capitalize transition-all ${sort === s ? "bg-accent text-text-inverse" : "text-text-muted hover:text-text-primary"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Category pills */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-pill text-xs font-body whitespace-nowrap transition-all ${activeCategory === cat ? "bg-elevated text-accent border border-accent/30" : "text-text-muted hover:text-text-primary border border-transparent"}`}>
                {cat}
              </button>
            ))}
          </div>

          {/* Thread list */}
          <div className="space-y-3">
            {filtered.map((thread) => (
              <GlassCard key={thread.id} hover={true} padding="none" className="cursor-pointer">
                <div className="flex items-center gap-4 p-4">
                  {/* Vote column */}
                  <div className="flex flex-col items-center gap-1 w-12 shrink-0">
                    <button className="text-text-muted hover:text-accent transition-colors text-xs">▲</button>
                    <span className="text-sm font-display font-bold text-text-primary">{thread.votes}</span>
                    <button className="text-text-muted hover:text-error transition-colors text-xs">▼</button>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {thread.pinned && <span className="text-[9px] font-mono text-accent bg-accent/10 px-1.5 py-0.5 rounded">PINNED</span>}
                      {thread.solved && <span className="text-[9px] font-mono text-success bg-success/10 px-1.5 py-0.5 rounded">SOLVED</span>}
                      <span className="text-[10px] font-mono text-text-muted bg-elevated px-1.5 py-0.5 rounded">{thread.category}</span>
                    </div>
                    <h3 className="text-sm font-body font-semibold text-text-primary hover:text-accent transition-colors">{thread.title}</h3>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] text-white font-bold" style={{ background: thread.color }}>{thread.avatar}</div>
                        <span className="text-[10px] text-text-muted font-body">{thread.author}</span>
                      </div>
                      <span className="text-[10px] text-text-muted">·</span>
                      <span className="text-[10px] text-text-muted font-body">{thread.lastReply}</span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="flex gap-6 shrink-0">
                    <div className="text-center">
                      <p className="text-sm font-mono text-text-primary">{thread.replies}</p>
                      <p className="text-[9px] text-text-muted font-mono">replies</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-mono text-text-secondary">{thread.views}</p>
                      <p className="text-[9px] text-text-muted font-mono">views</p>
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
