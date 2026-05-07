"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";
import DarkInput from "@/components/ui/DarkInput";
import LightBeamButton from "@/components/ui/LightBeamButton";

/* ── PRD §6 PAGE 13: Settings with tabs ── */
const accentOptions = [
  { name: "Electric Lime", value: "#c4ff00" },
  { name: "Violet", value: "#8b5cf6" },
  { name: "Cyan", value: "#06b6d4" },
  { name: "Emerald", value: "#10b981" },
  { name: "Rose", value: "#f43f5e" },
  { name: "Amber", value: "#f59e0b" },
];

const notificationEvents = [
  { id: "course_update", label: "Course updates", inApp: true, email: true, push: false },
  { id: "new_message", label: "New messages", inApp: true, email: false, push: true },
  { id: "assignment_due", label: "Assignment deadlines", inApp: true, email: true, push: true },
  { id: "quiz_graded", label: "Quiz graded", inApp: true, email: true, push: false },
  { id: "live_session", label: "Live session starting", inApp: true, email: false, push: true },
  { id: "ai_tips", label: "AI Tutor tips", inApp: true, email: false, push: false },
  { id: "marketing", label: "Marketing & promotions", inApp: false, email: false, push: false },
  { id: "achievement", label: "Achievement unlocked", inApp: true, email: false, push: true },
];

const invoices = [
  { id: "INV-2026-001", date: "Jan 15, 2026", amount: "$29.00", status: "Paid" },
  { id: "INV-2025-012", date: "Dec 15, 2025", amount: "$29.00", status: "Paid" },
  { id: "INV-2025-011", date: "Nov 15, 2025", amount: "$29.00", status: "Paid" },
];

const activeSessions = [
  { device: "Chrome · Windows 11", location: "Mumbai, IN", lastActive: "Now", current: true },
  { device: "Safari · iPhone 15", location: "Mumbai, IN", lastActive: "2h ago", current: false },
];

export default function SettingsPage() {
  const [tab, setTab] = useState<"notifications" | "billing" | "appearance" | "privacy">("notifications");
  const [selectedAccent, setSelectedAccent] = useState("#c4ff00");
  const [theme, setTheme] = useState<"dark" | "light" | "system">("dark");
  const [fontSize, setFontSize] = useState<"small" | "medium" | "large">("medium");
  const [colorblind, setColorblind] = useState(false);

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="student" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          <h1 className="text-3xl font-display font-bold text-text-primary mb-2">Settings</h1>
          <p className="text-text-secondary font-body mb-8">Manage your preferences and account.</p>

          {/* Tabs (PRD §6 PAGE 13) */}
          <div className="flex gap-1 mb-8 border-b border-[rgba(255,255,255,0.07)]">
            {(["notifications", "billing", "appearance", "privacy"] as const).map((t) => (
              <button key={t} onClick={() => setTab(t)}
                className={`px-5 py-3 text-sm font-body capitalize relative transition-colors ${tab === t ? "text-accent" : "text-text-muted hover:text-text-primary"}`}>
                {t}
                {tab === t && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent" />}
              </button>
            ))}
          </div>

          {/* ── Notifications Tab (PRD §6 PAGE 13) ── */}
          {tab === "notifications" && (
            <div className="max-w-3xl animate-fade-in">
              <GlassCard hover={false}>
                <h3 className="font-display font-semibold text-lg text-text-primary mb-6">Notification Preferences</h3>
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[rgba(255,255,255,0.07)]">
                      <th className="text-left py-3 text-xs text-text-muted font-mono uppercase">Event</th>
                      <th className="text-center py-3 text-xs text-text-muted font-mono uppercase w-20">In-App</th>
                      <th className="text-center py-3 text-xs text-text-muted font-mono uppercase w-20">Email</th>
                      <th className="text-center py-3 text-xs text-text-muted font-mono uppercase w-20">Push</th>
                    </tr>
                  </thead>
                  <tbody>
                    {notificationEvents.map((evt) => (
                      <tr key={evt.id} className="border-b border-[rgba(255,255,255,0.04)]">
                        <td className="py-3 text-sm font-body text-text-primary">{evt.label}</td>
                        {(["inApp", "email", "push"] as const).map((ch) => (
                          <td key={ch} className="text-center py-3">
                            <label className="inline-flex cursor-pointer">
                              <div className={`w-9 h-5 rounded-pill relative transition-colors ${evt[ch] ? "bg-accent/30" : "bg-subtle"}`}>
                                <div className={`absolute top-0.5 w-4 h-4 rounded-full transition-all ${evt[ch] ? "left-[18px] bg-accent" : "left-0.5 bg-text-muted"}`} />
                              </div>
                            </label>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="mt-6">
                  <LightBeamButton size="sm">Save Preferences</LightBeamButton>
                </div>
              </GlassCard>
            </div>
          )}

          {/* ── Billing Tab (PRD §6 PAGE 13) ── */}
          {tab === "billing" && (
            <div className="max-w-3xl space-y-6 animate-fade-in">
              <GlassCard hover={false}>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-display font-semibold text-lg text-text-primary">Current Plan</h3>
                    <p className="text-sm text-text-secondary font-body mt-1">Pro · Monthly</p>
                  </div>
                  <div className="text-right">
                    <p className="text-3xl font-display font-bold text-accent">$29</p>
                    <p className="text-xs text-text-muted font-body">per month</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <LightBeamButton size="sm">Upgrade to Annual (-20%)</LightBeamButton>
                  <LightBeamButton size="sm" variant="ghost">Cancel Plan</LightBeamButton>
                </div>
              </GlassCard>

              <GlassCard hover={false}>
                <h3 className="font-display font-semibold text-lg text-text-primary mb-4">Payment Method</h3>
                <div className="flex items-center gap-3 p-3 bg-elevated rounded-md mb-4">
                  <span className="text-lg">💳</span>
                  <div className="flex-1">
                    <p className="text-sm font-body text-text-primary">Visa •••• 4242</p>
                    <p className="text-xs text-text-muted">Expires 12/28</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-pill bg-success/10 text-success text-[10px] font-mono">Default</span>
                </div>
                <button className="text-xs text-accent hover:underline font-body">+ Add payment method</button>
              </GlassCard>

              <GlassCard hover={false}>
                <h3 className="font-display font-semibold text-lg text-text-primary mb-4">Invoice History</h3>
                <div className="space-y-2">
                  {invoices.map((inv) => (
                    <div key={inv.id} className="flex items-center justify-between p-3 bg-elevated rounded-md">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono text-text-muted">{inv.id}</span>
                        <span className="text-sm font-body text-text-primary">{inv.date}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-mono text-text-primary">{inv.amount}</span>
                        <span className="px-2 py-0.5 rounded-pill bg-success/10 text-success text-[10px] font-mono">{inv.status}</span>
                        <button className="text-xs text-accent hover:underline">PDF ↓</button>
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          )}

          {/* ── Appearance Tab (PRD §6 PAGE 13) ── */}
          {tab === "appearance" && (
            <div className="max-w-3xl space-y-6 animate-fade-in">
              <GlassCard hover={false}>
                <h3 className="font-display font-semibold text-lg text-text-primary mb-4">Theme</h3>
                <div className="grid grid-cols-3 gap-3">
                  {(["dark", "light", "system"] as const).map((t) => (
                    <button key={t} onClick={() => setTheme(t)}
                      className={`p-4 rounded-md border text-center transition-all ${theme === t ? "border-accent bg-accent/5" : "border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.15)]"}`}>
                      <span className="text-2xl block mb-2">{t === "dark" ? "🌙" : t === "light" ? "☀️" : "💻"}</span>
                      <p className="text-sm font-body text-text-primary capitalize">{t}</p>
                    </button>
                  ))}
                </div>
              </GlassCard>

              <GlassCard hover={false}>
                <h3 className="font-display font-semibold text-lg text-text-primary mb-4">Accent Color</h3>
                <div className="flex gap-3">
                  {accentOptions.map((color) => (
                    <button key={color.value} onClick={() => setSelectedAccent(color.value)}
                      className={`w-10 h-10 rounded-full transition-all ${selectedAccent === color.value ? "ring-2 ring-offset-2 ring-offset-base scale-110" : "hover:scale-105"}`}
                      style={{ background: color.value, outlineColor: color.value }}
                      title={color.name} />
                  ))}
                </div>
              </GlassCard>

              <GlassCard hover={false}>
                <h3 className="font-display font-semibold text-lg text-text-primary mb-4">Font Size</h3>
                <div className="flex gap-2">
                  {(["small", "medium", "large"] as const).map((s) => (
                    <button key={s} onClick={() => setFontSize(s)}
                      className={`px-4 py-2 rounded-pill text-sm font-body capitalize transition-all ${fontSize === s ? "bg-accent text-text-inverse" : "text-text-muted hover:text-text-primary"}`}>
                      {s}
                    </button>
                  ))}
                </div>
              </GlassCard>

              <GlassCard hover={false}>
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-display font-semibold text-lg text-text-primary">Colorblind Mode</h3>
                    <p className="text-sm text-text-secondary font-body mt-1">Adjust colors for deuteranopia.</p>
                  </div>
                  <button onClick={() => setColorblind(!colorblind)}
                    className={`w-12 h-6 rounded-pill relative transition-colors ${colorblind ? "bg-accent/30" : "bg-subtle"}`}>
                    <div className={`absolute top-0.5 w-5 h-5 rounded-full transition-all ${colorblind ? "left-[26px] bg-accent" : "left-0.5 bg-text-muted"}`} />
                  </button>
                </div>
              </GlassCard>
            </div>
          )}

          {/* ── Privacy Tab (PRD §6 PAGE 13) ── */}
          {tab === "privacy" && (
            <div className="max-w-3xl space-y-6 animate-fade-in">
              <GlassCard hover={false}>
                <h3 className="font-display font-semibold text-lg text-text-primary mb-4">Active Sessions</h3>
                <div className="space-y-3">
                  {activeSessions.map((s, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-elevated rounded-md">
                      <div className="flex items-center gap-3">
                        <span className={`w-2 h-2 rounded-full ${s.current ? "bg-success" : "bg-text-muted"}`} />
                        <div>
                          <p className="text-sm font-body text-text-primary">{s.device}</p>
                          <p className="text-xs text-text-muted">{s.location} · {s.lastActive}</p>
                        </div>
                      </div>
                      {!s.current && <button className="text-xs text-error hover:underline font-body">Revoke</button>}
                    </div>
                  ))}
                </div>
              </GlassCard>

              <GlassCard hover={false}>
                <h3 className="font-display font-semibold text-lg text-text-primary mb-2">Connected Accounts</h3>
                <p className="text-sm text-text-secondary font-body mb-4">Manage third-party sign-in providers.</p>
                <div className="flex items-center justify-between p-3 bg-elevated rounded-md">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">G</span>
                    <p className="text-sm font-body text-text-primary">Google · riya@gmail.com</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-pill bg-success/10 text-success text-[10px] font-mono">Connected</span>
                </div>
              </GlassCard>

              <GlassCard hover={false} className="border-error/20">
                <h3 className="font-display font-semibold text-lg text-error mb-2">Danger Zone</h3>
                <p className="text-sm text-text-secondary font-body mb-4">
                  Delete your account and all data. This action is irreversible (GDPR compliant).
                </p>
                <LightBeamButton size="sm" gradientColors={["#f43f5e", "#dc2626", "#f43f5e"]}>
                  Delete Account
                </LightBeamButton>
              </GlassCard>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
