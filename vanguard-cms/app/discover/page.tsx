"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";
import LightBeamButton from "@/components/ui/LightBeamButton";

const allCourses = [
  { id: 1, title: "Advanced React Patterns", instructor: "Sarah Chen", price: "Free", rating: 4.9, students: 2340, tag: "Web Dev", color: "#8b5cf6" },
  { id: 2, title: "Machine Learning Foundations", instructor: "Dr. Amir Khan", price: "$49", rating: 4.8, students: 1850, tag: "ML/AI", color: "#06b6d4" },
  { id: 3, title: "System Design Masterclass", instructor: "Alex Rivera", price: "$79", rating: 4.9, students: 3200, tag: "Architecture", color: "#10b981" },
  { id: 4, title: "TypeScript Deep Dive", instructor: "Priya Patel", price: "Free", rating: 4.7, students: 1200, tag: "Web Dev", color: "#f59e0b" },
  { id: 5, title: "Cloud Architecture on AWS", instructor: "James Lee", price: "$59", rating: 4.6, students: 980, tag: "Cloud", color: "#f43f5e" },
  { id: 6, title: "iOS Development with Swift", instructor: "Maria Garcia", price: "$69", rating: 4.8, students: 1540, tag: "Mobile", color: "#8b5cf6" },
  { id: 7, title: "Data Engineering Pipeline", instructor: "Raj Kapoor", price: "$49", rating: 4.5, students: 760, tag: "Data", color: "#06b6d4" },
  { id: 8, title: "Cybersecurity Essentials", instructor: "Olivia Brown", price: "Free", rating: 4.7, students: 2100, tag: "Security", color: "#10b981" },
];

const categories = ["All", "Web Dev", "ML/AI", "Architecture", "Cloud", "Mobile", "Data", "Security"];

export default function DiscoverPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = allCourses.filter((c) => {
    const matchesCategory = activeCategory === "All" || c.tag === activeCategory;
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="student" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          <div className="mb-8">
            <h1 className="text-3xl font-display font-bold text-text-primary mb-2">Discover Courses</h1>
            <p className="text-text-secondary font-body">Explore world-class courses powered by AI recommendations.</p>
          </div>

          {/* Search + Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="search"
                placeholder="Search courses, instructors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-subtle border border-[rgba(255,255,255,0.07)] rounded-md
                  pl-10 pr-4 py-3 text-sm text-text-primary placeholder:text-text-muted
                  focus:outline-none focus:border-accent transition-all"
              />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-pill text-sm font-body whitespace-nowrap transition-all ${
                    activeCategory === cat
                      ? "bg-accent text-text-inverse font-semibold"
                      : "border border-[rgba(255,255,255,0.1)] text-text-secondary hover:border-accent hover:text-accent"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Course Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((course) => (
              <GlassCard key={course.id} padding="none" className="group cursor-pointer overflow-hidden">
                {/* Thumbnail */}
                <div className="h-40 relative" style={{ background: `linear-gradient(135deg, ${course.color}22, #14141400)` }}>
                  <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-pill bg-[rgba(0,0,0,0.5)] backdrop-blur-sm text-[10px] font-mono text-text-primary border border-[rgba(255,255,255,0.1)]">
                      {course.tag}
                    </span>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 rounded-full bg-[rgba(0,0,0,0.6)] backdrop-blur-sm flex items-center justify-center border border-[rgba(255,255,255,0.2)]">
                      <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                    </div>
                  </div>
                </div>
                {/* Info */}
                <div className="p-4">
                  <h3 className="font-display font-semibold text-sm text-text-primary mb-1 line-clamp-2 group-hover:text-accent transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-xs text-text-muted font-body mb-3 flex items-center gap-1.5">
                    <span className="w-4 h-4 rounded-full inline-flex items-center justify-center text-[8px] text-white" style={{ background: course.color }}>
                      {course.instructor.charAt(0)}
                    </span>
                    {course.instructor}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-accent font-mono">★ {course.rating}</span>
                      <span className="text-[10px] text-text-muted">({course.students.toLocaleString()})</span>
                    </div>
                    <span className={`text-sm font-display font-bold ${course.price === "Free" ? "text-success" : "text-text-primary"}`}>
                      {course.price}
                    </span>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="text-4xl mb-4">🔍</p>
              <p className="text-text-secondary font-body">No courses found. Try different filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
