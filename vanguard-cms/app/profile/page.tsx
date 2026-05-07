"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";
import DarkInput from "@/components/ui/DarkInput";
import LightBeamButton from "@/components/ui/LightBeamButton";
import ProgressRing from "@/components/ui/ProgressRing";

const profile = {
  name: "Riya Sharma", email: "riya@example.com", bio: "Full-stack developer passionate about React and ML.",
  timezone: "Asia/Kolkata", phone: "+91 9876543210", joined: "January 2026",
  xp: 2340, level: 12, rank: 24, streak: 7, coursesCompleted: 2, certCount: 3,
};

const skills = [
  { name: "React", pct: 85 }, { name: "TypeScript", pct: 72 }, { name: "System Design", pct: 65 },
  { name: "Machine Learning", pct: 45 }, { name: "Python", pct: 78 }, { name: "Node.js", pct: 60 },
];

export default function ProfilePage() {
  const [tab, setTab] = useState<"profile" | "security" | "preferences">("profile");
  const [name, setName] = useState(profile.name);
  const [bio, setBio] = useState(profile.bio);

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="student" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          {/* Hero Card */}
          <GlassCard hover={false} className="mb-8">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-brand-violet flex items-center justify-center text-white text-3xl font-display font-bold ring-4 ring-accent/20">
                R
              </div>
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-2xl font-display font-bold text-text-primary">{profile.name}</h1>
                <p className="text-sm text-text-secondary font-body mt-1">{profile.bio}</p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-3">
                  <span className="text-xs text-text-muted font-body">📧 {profile.email}</span>
                  <span className="text-xs text-text-muted font-body">🌍 {profile.timezone}</span>
                  <span className="text-xs text-text-muted font-body">📅 Joined {profile.joined}</span>
                </div>
              </div>
              <div className="flex gap-6 text-center">
                <div>
                  <p className="text-2xl font-display font-bold text-accent">{profile.xp}</p>
                  <p className="text-[10px] text-text-muted font-mono">XP</p>
                </div>
                <div>
                  <p className="text-2xl font-display font-bold text-brand-violet">Lv.{profile.level}</p>
                  <p className="text-[10px] text-text-muted font-mono">Level</p>
                </div>
                <div>
                  <p className="text-2xl font-display font-bold text-success">🔥{profile.streak}</p>
                  <p className="text-[10px] text-text-muted font-mono">Streak</p>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Tabs */}
          <div className="flex gap-1 mb-6 border-b border-[rgba(255,255,255,0.07)]">
            {(["profile", "security", "preferences"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-5 py-3 text-sm font-body capitalize relative transition-colors ${tab === t ? "text-accent" : "text-text-muted hover:text-text-primary"}`}>
                {t}
                {tab === t && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
              </button>
            ))}
          </div>

          {tab === "profile" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 animate-fade-in">
              {/* Edit Form */}
              <div className="lg:col-span-2 space-y-6">
                <GlassCard hover={false}>
                  <h3 className="font-display font-semibold text-lg text-text-primary mb-4">Personal Information</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <DarkInput label="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
                      <DarkInput label="Email" value={profile.email} disabled />
                    </div>
                    <div>
                      <label className="text-sm font-body text-text-secondary font-medium mb-1.5 block">Bio</label>
                      <textarea value={bio} onChange={(e) => setBio(e.target.value)}
                        className="w-full bg-subtle border border-[rgba(255,255,255,0.07)] rounded-sm px-4 py-3 text-sm text-text-primary font-body focus:outline-none focus:border-accent transition-all min-h-[80px] resize-none" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <DarkInput label="Phone" value={profile.phone} />
                      <DarkInput label="Timezone" value={profile.timezone} />
                    </div>
                    <LightBeamButton size="md">Save Changes</LightBeamButton>
                  </div>
                </GlassCard>
              </div>

              {/* Skills */}
              <div className="space-y-4">
                <GlassCard hover={false}>
                  <h3 className="font-display font-semibold text-text-primary mb-4">Skills</h3>
                  <div className="space-y-3">
                    {skills.map((s) => (
                      <div key={s.name}>
                        <div className="flex justify-between mb-1">
                          <span className="text-xs font-body text-text-secondary">{s.name}</span>
                          <span className="text-xs font-mono text-accent">{s.pct}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-subtle rounded-full overflow-hidden">
                          <div className="h-full bg-accent rounded-full transition-all duration-700" style={{ width: `${s.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </GlassCard>

                <GlassCard hover={false}>
                  <h3 className="font-display font-semibold text-text-primary mb-3">Badges</h3>
                  <div className="flex flex-wrap gap-2">
                    {["🏆", "⚡", "📖", "🎯", "💎", "🔥", "🌟", "🎓"].map((b, i) => (
                      <div key={i} className="w-10 h-10 rounded-full bg-elevated flex items-center justify-center text-lg hover:scale-110 transition-transform cursor-pointer">{b}</div>
                    ))}
                  </div>
                </GlassCard>
              </div>
            </div>
          )}

          {tab === "security" && (
            <div className="max-w-2xl space-y-6 animate-fade-in">
              <GlassCard hover={false}>
                <h3 className="font-display font-semibold text-lg text-text-primary mb-4">Change Password</h3>
                <div className="space-y-4">
                  <DarkInput label="Current Password" type="password" placeholder="••••••••" />
                  <DarkInput label="New Password" type="password" placeholder="Min 8 chars" />
                  <DarkInput label="Confirm New Password" type="password" placeholder="••••••••" />
                  <LightBeamButton size="md">Update Password</LightBeamButton>
                </div>
              </GlassCard>
              <GlassCard hover={false}>
                <h3 className="font-display font-semibold text-lg text-text-primary mb-4">Two-Factor Authentication</h3>
                <p className="text-sm text-text-secondary font-body mb-4">Add an extra layer of security to your account.</p>
                <LightBeamButton size="md" variant="ghost">Enable 2FA</LightBeamButton>
              </GlassCard>
            </div>
          )}

          {tab === "preferences" && (
            <div className="max-w-2xl space-y-6 animate-fade-in">
              <GlassCard hover={false}>
                <h3 className="font-display font-semibold text-lg text-text-primary mb-4">Notifications</h3>
                <div className="space-y-3">
                  {["Email notifications", "Push notifications", "Course updates", "AI Tutor tips", "Marketing emails"].map((item) => (
                    <label key={item} className="flex items-center justify-between cursor-pointer">
                      <span className="text-sm font-body text-text-secondary">{item}</span>
                      <div className="w-10 h-5 rounded-pill bg-accent/20 relative cursor-pointer">
                        <div className="absolute left-0.5 top-0.5 w-4 h-4 rounded-full bg-accent transition-transform" />
                      </div>
                    </label>
                  ))}
                </div>
              </GlassCard>
              <GlassCard hover={false}>
                <h3 className="font-display font-semibold text-lg text-text-primary mb-4">Accessibility</h3>
                <div className="space-y-3">
                  {[{ label: "Font Size", options: ["Small", "Medium", "Large"] }, { label: "Reduce Animations", options: ["Off", "On"] }].map((pref) => (
                    <div key={pref.label} className="flex items-center justify-between">
                      <span className="text-sm font-body text-text-secondary">{pref.label}</span>
                      <div className="flex gap-1">
                        {pref.options.map((o, oi) => (
                          <button key={o} className={`px-3 py-1 rounded-pill text-xs font-body transition-all ${oi === 1 ? "bg-accent text-text-inverse" : "text-text-muted hover:text-text-primary"}`}>{o}</button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
