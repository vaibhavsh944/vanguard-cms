"use client";

import React from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import StatTile from "@/components/ui/StatTile";
import GlassCard from "@/components/ui/GlassCard";
import LightBeamButton from "@/components/ui/LightBeamButton";

const users = [
  { name: "Riya Sharma", email: "riya@example.com", role: "student", courses: 4, joined: "Jan 2026", status: "active" },
  { name: "Sarah Chen", email: "sarah@example.com", role: "instructor", courses: 3, joined: "Nov 2025", status: "active" },
  { name: "Alex Rivera", email: "alex@example.com", role: "instructor", courses: 2, joined: "Dec 2025", status: "active" },
  { name: "Dr. Amir Khan", email: "amir@example.com", role: "instructor", courses: 1, joined: "Feb 2026", status: "active" },
  { name: "James Lee", email: "james@example.com", role: "student", courses: 2, joined: "Mar 2026", status: "inactive" },
  { name: "Maria Garcia", email: "maria@example.com", role: "student", courses: 5, joined: "Jan 2026", status: "active" },
];

const systemHealth = [
  { label: "API Response", value: "42ms", status: "good" },
  { label: "DB Connections", value: "12/100", status: "good" },
  { label: "Storage Used", value: "34 GB", status: "warning" },
  { label: "AI Tokens (MTD)", value: "1.2M", status: "good" },
];

const roleColors: Record<string, string> = {
  student: "bg-brand-cyan/10 text-brand-cyan",
  instructor: "bg-brand-violet/10 text-brand-violet",
  admin: "bg-accent/10 text-accent",
};

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="admin" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatTile label="Total Users" value="3,540" trend={{ value: 12, direction: "up" }} tint="rgba(196,255,0,0.06)" />
            <StatTile label="Active Courses" value="42" trend={{ value: 8, direction: "up" }} tint="rgba(139,92,246,0.06)" />
            <StatTile label="Revenue (MTD)" value="$18,400" trend={{ value: 24, direction: "up" }} tint="rgba(74,222,128,0.06)" />
            <StatTile label="AI Queries" value="12,400" trend={{ value: 35, direction: "up" }} tint="rgba(245,158,11,0.06)" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* System Health */}
            <GlassCard>
              <h3 className="font-display font-semibold text-text-primary mb-4">System Health</h3>
              <div className="space-y-3">
                {systemHealth.map((item) => (
                  <div key={item.label} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${item.status === "good" ? "bg-success" : "bg-warning animate-pulse"}`} />
                      <span className="text-sm font-body text-text-secondary">{item.label}</span>
                    </div>
                    <span className="text-sm font-mono text-text-primary">{item.value}</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Quick Actions */}
            <GlassCard className="lg:col-span-2">
              <h3 className="font-display font-semibold text-text-primary mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {[
                  { icon: "👤", label: "Add User" },
                  { icon: "📚", label: "New Course" },
                  { icon: "📊", label: "Reports" },
                  { icon: "⚙️", label: "Settings" },
                  { icon: "🔔", label: "Broadcast" },
                  { icon: "💳", label: "Payments" },
                  { icon: "🛡️", label: "Compliance" },
                  { icon: "📋", label: "Audit Log" },
                ].map((action) => (
                  <button key={action.label} className="p-3 rounded-md border border-[rgba(255,255,255,0.08)] hover:border-accent hover:bg-accent/5 transition-all text-center">
                    <span className="text-xl block mb-1">{action.icon}</span>
                    <span className="text-[10px] font-body text-text-secondary">{action.label}</span>
                  </button>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Users Table */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold text-lg text-text-primary">Users</h3>
            <div className="flex gap-3">
              <input placeholder="Search users..." className="bg-subtle border border-[rgba(255,255,255,0.07)] rounded-pill px-4 py-2 text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent w-56" />
              <LightBeamButton size="sm">+ Add User</LightBeamButton>
            </div>
          </div>
          <GlassCard hover={false} padding="none">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[rgba(255,255,255,0.07)]">
                  {["User", "Role", "Courses", "Joined", "Status", "Actions"].map((h) => (
                    <th key={h} className="text-left px-5 py-3 text-xs text-text-muted font-mono uppercase">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {users.map((u) => (
                  <tr key={u.email} className="border-b border-[rgba(255,255,255,0.04)] hover:bg-elevated/50 transition-colors">
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-brand-violet flex items-center justify-center text-white text-xs font-bold">{u.name[0]}</div>
                        <div>
                          <p className="text-sm font-body text-text-primary">{u.name}</p>
                          <p className="text-[10px] text-text-muted">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3"><span className={`px-2 py-0.5 rounded-pill text-[10px] font-mono capitalize ${roleColors[u.role]}`}>{u.role}</span></td>
                    <td className="px-5 py-3 text-sm font-mono text-text-secondary">{u.courses}</td>
                    <td className="px-5 py-3 text-xs text-text-muted font-body">{u.joined}</td>
                    <td className="px-5 py-3">
                      <span className={`w-2 h-2 rounded-full inline-block mr-1.5 ${u.status === "active" ? "bg-success" : "bg-text-muted"}`} />
                      <span className="text-xs text-text-secondary capitalize">{u.status}</span>
                    </td>
                    <td className="px-5 py-3">
                      <button className="text-xs text-text-muted hover:text-accent transition-colors">Edit</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
