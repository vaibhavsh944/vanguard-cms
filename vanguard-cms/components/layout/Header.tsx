"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function Header() {
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <header className="fixed top-0 left-sidebar right-0 h-header bg-base/90 backdrop-blur-xl
      border-b border-[rgba(255,255,255,0.07)] flex items-center justify-between px-6 z-30">
      {/* Left: Greeting */}
      <div>
        <h1 className="text-lg font-display font-semibold text-text-primary">
          Good morning, Riya 👋
        </h1>
        <p className="text-xs text-text-muted font-mono">
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
        </p>
      </div>

      {/* Center: Search */}
      <div className="flex-1 max-w-md mx-8">
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="search"
            placeholder="Search courses, lessons..."
            className="w-full bg-subtle border border-[rgba(255,255,255,0.07)] rounded-pill
              pl-10 pr-4 py-2 text-sm text-text-primary placeholder:text-text-muted
              focus:outline-none focus:border-accent focus:shadow-[0_0_0_3px_rgba(196,255,0,0.1)]
              transition-all duration-200"
          />
          <kbd className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-text-muted
            bg-elevated border border-[rgba(255,255,255,0.1)] rounded px-1.5 py-0.5 font-mono">
            ⌘K
          </kbd>
        </div>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-4">
        {/* Notifications */}
        <button
          onClick={() => setNotifOpen(!notifOpen)}
          className="relative p-2 rounded-full hover:bg-elevated transition-colors"
          aria-label="Notifications"
        >
          <svg className="w-5 h-5 text-text-secondary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
          </svg>
          {/* Unread badge */}
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-accent" />
        </button>

        {/* Avatar */}
        <Link href="/profile" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-full bg-brand-violet flex items-center justify-center text-white text-sm font-bold
            ring-2 ring-transparent hover:ring-accent transition-all duration-200">
            R
          </div>
        </Link>
      </div>
    </header>
  );
}
