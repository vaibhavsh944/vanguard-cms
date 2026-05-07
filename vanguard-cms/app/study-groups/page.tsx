"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";
import LightBeamButton from "@/components/ui/LightBeamButton";
import AvatarStack from "@/components/ui/AvatarStack";

/* ── PRD §8 Category 7: Study Groups ── */
const myGroups = [
  { id: "g1", name: "React Enthusiasts", members: 8, maxMembers: 12, course: "Advanced React Patterns", lastActive: "5 min ago", color: "#8b5cf6",
    avatars: [{ name: "Riya" }, { name: "Alex" }, { name: "Sarah" }, { name: "James" }, { name: "Maria" }] },
  { id: "g2", name: "ML Study Buddies", members: 5, maxMembers: 8, course: "Machine Learning Foundations", lastActive: "1 hour ago", color: "#06b6d4",
    avatars: [{ name: "Riya" }, { name: "Amir" }, { name: "Chen" }] },
];

const discoverGroups = [
  { id: "g3", name: "System Design Weekly", members: 15, maxMembers: 20, course: "System Design Masterclass", color: "#10b981",
    avatars: [{ name: "Alex" }, { name: "Emma" }, { name: "Lucas" }], description: "Weekly design reviews and mock interviews." },
  { id: "g4", name: "TypeScript Wizards", members: 10, maxMembers: 15, course: "TypeScript Deep Dive", color: "#f59e0b",
    avatars: [{ name: "Priya" }, { name: "James" }], description: "Advanced TS patterns, type challenges, and code reviews." },
  { id: "g5", name: "Full-Stack Builders", members: 7, maxMembers: 10, course: "General", color: "#f43f5e",
    avatars: [{ name: "Maria" }, { name: "Chen" }, { name: "Emma" }], description: "Build real projects together. Frontend + Backend." },
];

export default function StudyGroupsPage() {
  const [tab, setTab] = useState<"my-groups" | "discover">("my-groups");

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="student" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-text-primary">Study Groups</h1>
              <p className="text-text-secondary font-body mt-1">Learn together. Collaborate. Grow faster.</p>
            </div>
            <LightBeamButton size="sm" gradientColors={["#06b6d4", "#8b5cf6", "#06b6d4"]}>+ Create Group</LightBeamButton>
          </div>

          <div className="flex gap-1 mb-8 border-b border-[rgba(255,255,255,0.07)]">
            {(["my-groups", "discover"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-5 py-3 text-sm font-body capitalize relative transition-colors ${tab === t ? "text-accent" : "text-text-muted hover:text-text-primary"}`}>
                {t.replace("-", " ")}
                {tab === t && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
              </button>
            ))}
          </div>

          {tab === "my-groups" && (
            <div className="space-y-4 animate-fade-in">
              {myGroups.map((group) => (
                <GlassCard key={group.id} hover={false} className="flex items-center gap-6">
                  <div className="w-14 h-14 rounded-lg flex items-center justify-center text-2xl font-display font-bold text-white shrink-0" style={{ background: group.color }}>
                    {group.name[0]}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-display font-semibold text-text-primary">{group.name}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-text-muted font-mono bg-elevated px-1.5 py-0.5 rounded">{group.course}</span>
                      <span className="text-xs text-text-muted font-body">{group.members}/{group.maxMembers} members</span>
                      <span className="text-xs text-text-muted font-body">· Active {group.lastActive}</span>
                    </div>
                  </div>
                  <AvatarStack avatars={group.avatars} size={28} />
                  <LightBeamButton size="sm" variant="ghost">Open →</LightBeamButton>
                </GlassCard>
              ))}
              {myGroups.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-4xl mb-4">👥</p>
                  <p className="text-text-secondary font-body">You haven&apos;t joined any study groups yet.</p>
                  <button onClick={() => setTab("discover")} className="text-accent text-sm font-body mt-2 hover:underline">Discover groups →</button>
                </div>
              )}
            </div>
          )}

          {tab === "discover" && (
            <div className="animate-fade-in">
              <input placeholder="Search study groups..." className="w-full max-w-md bg-subtle border border-[rgba(255,255,255,0.07)] rounded-pill px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent mb-6" />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {discoverGroups.map((group) => (
                  <GlassCard key={group.id} className="flex flex-col">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-display font-bold text-white shrink-0" style={{ background: group.color }}>
                        {group.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-display font-semibold text-text-primary truncate">{group.name}</h3>
                        <span className="text-[10px] text-text-muted font-mono">{group.course}</span>
                      </div>
                    </div>
                    <p className="text-xs text-text-secondary font-body mb-4 flex-1">{group.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AvatarStack avatars={group.avatars} size={22} max={3} />
                        <span className="text-[10px] text-text-muted font-mono">{group.members}/{group.maxMembers}</span>
                      </div>
                      <LightBeamButton size="sm">Join</LightBeamButton>
                    </div>
                  </GlassCard>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
