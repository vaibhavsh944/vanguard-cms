"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";
import ProgressRing from "@/components/ui/ProgressRing";

const courses = [
  { name: "Advanced React Patterns", grade: 87, quizAvg: 92, assignAvg: 82, progress: 72, status: "In Progress" },
  { name: "Machine Learning Foundations", grade: 74, quizAvg: 78, assignAvg: 70, progress: 45, status: "In Progress" },
  { name: "System Design Masterclass", grade: 95, quizAvg: 98, assignAvg: 92, progress: 100, status: "Completed" },
  { name: "Python for Data Science", grade: 88, quizAvg: 85, assignAvg: 91, progress: 100, status: "Completed" },
];

const recentGrades = [
  { course: "React Patterns", item: "Module 2 Quiz", type: "Quiz", score: 92, max: 100, date: "2 days ago", color: "#8b5cf6" },
  { course: "ML Foundations", item: "Linear Regression Assignment", type: "Assignment", score: 78, max: 100, date: "5 days ago", color: "#06b6d4" },
  { course: "React Patterns", item: "Compound Components Lab", type: "Assignment", score: 85, max: 100, date: "1 week ago", color: "#8b5cf6" },
  { course: "System Design", item: "Final Exam", type: "Quiz", score: 98, max: 100, date: "2 weeks ago", color: "#10b981" },
];

function gradeColor(score: number) {
  if (score >= 90) return "text-success";
  if (score >= 70) return "text-accent";
  if (score >= 50) return "text-warning";
  return "text-error";
}

function gradeLetter(score: number) {
  if (score >= 93) return "A";
  if (score >= 90) return "A-";
  if (score >= 87) return "B+";
  if (score >= 83) return "B";
  if (score >= 80) return "B-";
  if (score >= 77) return "C+";
  if (score >= 73) return "C";
  if (score >= 70) return "C-";
  return "F";
}

export default function GradebookPage() {
  const [view, setView] = useState<"overview" | "detailed">("overview");
  const overallGPA = (courses.reduce((a, c) => a + c.grade, 0) / courses.length).toFixed(1);

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="student" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-display font-bold text-text-primary">Gradebook</h1>
              <p className="text-text-secondary font-body mt-1">Track your academic performance.</p>
            </div>
            <div className="flex gap-2">
              {(["overview", "detailed"] as const).map((v) => (
                <button key={v} onClick={() => setView(v)}
                  className={`px-4 py-2 rounded-pill text-xs font-body capitalize transition-all ${view === v ? "bg-accent text-text-inverse" : "text-text-muted hover:text-text-primary"}`}>
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <GlassCard className="text-center">
              <p className="text-sm text-text-secondary font-body mb-2">Overall Average</p>
              <p className={`text-4xl font-display font-bold ${gradeColor(parseFloat(overallGPA))}`}>{overallGPA}%</p>
              <p className="text-xs text-text-muted mt-1">Grade: {gradeLetter(parseFloat(overallGPA))}</p>
            </GlassCard>
            <GlassCard className="text-center">
              <p className="text-sm text-text-secondary font-body mb-2">Courses Completed</p>
              <p className="text-4xl font-display font-bold text-success">{courses.filter((c) => c.status === "Completed").length}</p>
              <p className="text-xs text-text-muted mt-1">of {courses.length} enrolled</p>
            </GlassCard>
            <GlassCard className="text-center">
              <p className="text-sm text-text-secondary font-body mb-2">Best Performance</p>
              <p className="text-4xl font-display font-bold text-brand-violet">98%</p>
              <p className="text-xs text-text-muted mt-1">System Design Final</p>
            </GlassCard>
          </div>

          {/* Grades Table */}
          <GlassCard hover={false} padding="none">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[rgba(255,255,255,0.07)]">
                    <th className="text-left px-5 py-3 text-xs text-text-muted font-mono uppercase">Course</th>
                    <th className="text-center px-3 py-3 text-xs text-text-muted font-mono uppercase">Quiz Avg</th>
                    <th className="text-center px-3 py-3 text-xs text-text-muted font-mono uppercase">Assignment Avg</th>
                    <th className="text-center px-3 py-3 text-xs text-text-muted font-mono uppercase">Overall</th>
                    <th className="text-center px-3 py-3 text-xs text-text-muted font-mono uppercase">Grade</th>
                    <th className="text-center px-3 py-3 text-xs text-text-muted font-mono uppercase">Progress</th>
                    <th className="text-center px-3 py-3 text-xs text-text-muted font-mono uppercase">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.map((c, i) => (
                    <tr key={i} className="border-b border-[rgba(255,255,255,0.04)] hover:bg-elevated/50 transition-colors">
                      <td className="px-5 py-4 text-sm font-body text-text-primary font-medium">{c.name}</td>
                      <td className={`px-3 py-4 text-center text-sm font-mono ${gradeColor(c.quizAvg)}`}>{c.quizAvg}%</td>
                      <td className={`px-3 py-4 text-center text-sm font-mono ${gradeColor(c.assignAvg)}`}>{c.assignAvg}%</td>
                      <td className={`px-3 py-4 text-center text-sm font-mono font-bold ${gradeColor(c.grade)}`}>{c.grade}%</td>
                      <td className="px-3 py-4 text-center text-sm font-display font-bold text-text-primary">{gradeLetter(c.grade)}</td>
                      <td className="px-3 py-4">
                        <div className="flex items-center justify-center">
                          <ProgressRing value={c.progress} size={36} strokeWidth={3}>
                            <span className="text-[8px] font-mono text-accent">{c.progress}%</span>
                          </ProgressRing>
                        </div>
                      </td>
                      <td className="px-3 py-4 text-center">
                        <span className={`px-2 py-0.5 rounded-pill text-[10px] font-mono ${c.status === "Completed" ? "bg-success/10 text-success" : "bg-accent/10 text-accent"}`}>
                          {c.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>

          {/* Recent Grades */}
          <h2 className="text-xl font-display font-semibold text-text-primary mt-8 mb-4">Recent Grades</h2>
          <div className="space-y-3">
            {recentGrades.map((g, i) => (
              <GlassCard key={i} hover={false} padding="sm" className="flex items-center gap-4">
                <div className="w-1 h-10 rounded-full" style={{ background: g.color }} />
                <div className="flex-1">
                  <p className="text-sm font-body text-text-primary font-medium">{g.item}</p>
                  <p className="text-xs text-text-muted">{g.course} · {g.type}</p>
                </div>
                <div className="text-right">
                  <p className={`text-lg font-display font-bold ${gradeColor(g.score)}`}>{g.score}/{g.max}</p>
                  <p className="text-[10px] text-text-muted">{g.date}</p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
