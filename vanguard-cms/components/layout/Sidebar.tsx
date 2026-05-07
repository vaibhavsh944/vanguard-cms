"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
  role?: "student" | "instructor" | "admin";
}

const navItems = {
  student: [
    { label: "Dashboard", href: "/dashboard", icon: "◆" },
    { label: "My Courses", href: "/courses", icon: "◈" },
    { label: "Discover", href: "/discover", icon: "◇" },
    { label: "AI Tutor", href: "/ai-tutor", icon: "◎" },
    { label: "Live Sessions", href: "/live-sessions", icon: "●" },
    { label: "Messages", href: "/messages", icon: "◉" },
    { label: "Forum", href: "/forum", icon: "◫" },
    { label: "Study Groups", href: "/study-groups", icon: "◧" },
    { label: "Leaderboard", href: "/leaderboard", icon: "★" },
    { label: "Achievements", href: "/certificates", icon: "▦" },
    { label: "Calendar", href: "/calendar", icon: "◇" },
  ],
  instructor: [
    { label: "Dashboard", href: "/instructor/dashboard", icon: "◆" },
    { label: "My Courses", href: "/instructor/courses", icon: "◈" },
    { label: "Live Sessions", href: "/instructor/live-sessions", icon: "●" },
    { label: "Gradebook", href: "/instructor/gradebook", icon: "◫" },
    { label: "Analytics", href: "/analytics", icon: "◧" },
    { label: "Messages", href: "/messages", icon: "◉" },
  ],
  admin: [
    { label: "Dashboard", href: "/admin/dashboard", icon: "◆" },
    { label: "Users", href: "/admin/users", icon: "◈" },
    { label: "Courses", href: "/admin/courses", icon: "◇" },
    { label: "Reports", href: "/admin/reports", icon: "◧" },
    { label: "Payments", href: "/admin/payments", icon: "◉" },
    { label: "Compliance", href: "/admin/compliance", icon: "◎" },
    { label: "Settings", href: "/admin/settings", icon: "◫" },
    { label: "Audit Logs", href: "/admin/audit-logs", icon: "▦" },
  ],
};

export default function Sidebar({ role = "student" }: SidebarProps) {
  const pathname = usePathname();
  const items = navItems[role];

  return (
    <aside className="fixed left-0 top-0 h-screen w-sidebar bg-surface border-r border-[rgba(255,255,255,0.07)]
      flex flex-col z-40 transition-transform duration-300">
      {/* Logo */}
      <div className="h-header flex items-center px-5 border-b border-[rgba(255,255,255,0.07)]">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-sm bg-accent flex items-center justify-center">
            <span className="font-display font-bold text-text-inverse text-sm">V</span>
          </div>
          <div>
            <span className="font-display font-bold text-text-primary text-sm tracking-wide">VANGUARD</span>
            <span className="text-text-muted text-[10px] ml-1 font-mono">CMS</span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        <ul className="flex flex-col gap-1">
          {items.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm font-body
                    transition-all duration-200 group
                    ${isActive
                      ? "bg-accent text-text-inverse font-semibold"
                      : "text-text-secondary hover:text-text-primary hover:bg-elevated"
                    }`}
                >
                  <span className={`text-sm ${isActive ? "text-text-inverse" : "text-text-muted group-hover:text-text-primary"}`}>
                    {item.icon}
                  </span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom section */}
      <div className="p-4 border-t border-[rgba(255,255,255,0.07)]">
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-full bg-brand-violet flex items-center justify-center text-white text-xs font-bold">
            R
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-body text-text-primary truncate">Riya Sharma</p>
            <p className="text-xs text-text-muted capitalize">{role}</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
