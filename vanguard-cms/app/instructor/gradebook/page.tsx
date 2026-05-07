"use client";

import React, { useState } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";
import StatTile from "@/components/ui/StatTile";
import LightBeamButton from "@/components/ui/LightBeamButton";

/* ── PRD §8 F-ASSESS-06: Instructor Gradebook ── */
const courses = [
  { id: "react", name: "Advanced React Patterns" },
  { id: "ml", name: "Machine Learning Foundations" },
];

const students = [
  { name: "Riya Sharma", email: "riya@example.com", quiz1: 92, quiz2: 88, assignment1: 95, midterm: 85, final: null, participation: 90 },
  { name: "James Lee", email: "james@example.com", quiz1: 78, quiz2: 82, assignment1: 88, midterm: 75, final: null, participation: 85 },
  { name: "Maria Garcia", email: "maria@example.com", quiz1: 95, quiz2: 91, assignment1: 98, midterm: 92, final: null, participation: 95 },
  { name: "Chen Wei", email: "chen@example.com", quiz1: 65, quiz2: 70, assignment1: 72, midterm: 68, final: null, participation: 60 },
  { name: "Emma Wilson", email: "emma@example.com", quiz1: 88, quiz2: 85, assignment1: 90, midterm: 82, final: null, participation: 88 },
  { name: "Lucas Santos", email: "lucas@example.com", quiz1: 72, quiz2: 68, assignment1: 75, midterm: 70, final: null, participation: 65 },
];

const assessmentCols = ["Quiz 1", "Quiz 2", "Assignment 1", "Midterm", "Final", "Participation"];

function getLetterGrade(avg: number): { letter: string; color: string } {
  if (avg >= 90) return { letter: "A", color: "text-success" };
  if (avg >= 80) return { letter: "B", color: "text-accent" };
  if (avg >= 70) return { letter: "C", color: "text-warning" };
  if (avg >= 60) return { letter: "D", color: "text-brand-amber" };
  return { letter: "F", color: "text-error" };
}

function getScoreColor(score: number | null): string {
  if (score === null) return "text-text-muted";
  if (score >= 90) return "text-success";
  if (score >= 80) return "text-accent";
  if (score >= 70) return "text-warning";
  return "text-error";
}

export default function InstructorGradebookPage() {
  const [selectedCourse, setSelectedCourse] = useState("react");
  const [search, setSearch] = useState("");

  const filtered = students.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()));

  const classAvg = Math.round(filtered.reduce((sum, s) => {
    const scores = [s.quiz1, s.quiz2, s.assignment1, s.midterm, s.participation].filter((x) => x !== null) as number[];
    return sum + scores.reduce((a, b) => a + b, 0) / scores.length;
  }, 0) / filtered.length);

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="instructor" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-display font-bold text-text-primary">Gradebook</h1>
              <p className="text-text-secondary font-body mt-1">Grade and track student performance.</p>
            </div>
            <div className="flex gap-3">
              <LightBeamButton size="sm" variant="ghost">Import CSV</LightBeamButton>
              <LightBeamButton size="sm" variant="ghost">Export CSV</LightBeamButton>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
            <StatTile label="Total Students" value={String(filtered.length)} tint="rgba(196,255,0,0.06)" />
            <StatTile label="Class Average" value={`${classAvg}%`} tint="rgba(139,92,246,0.06)" />
            <StatTile label="Passing Rate" value="83%" trend={{ value: 5, direction: "up" }} tint="rgba(74,222,128,0.06)" />
            <StatTile label="Pending Grades" value="2" tint="rgba(245,158,11,0.06)" />
          </div>

          {/* Course selector + search */}
          <div className="flex items-center gap-4 mb-6">
            <select value={selectedCourse} onChange={(e) => setSelectedCourse(e.target.value)}
              className="bg-subtle border border-[rgba(255,255,255,0.07)] rounded-sm px-4 py-2.5 text-sm text-text-primary font-body focus:outline-none focus:border-accent">
              {courses.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <input value={search} onChange={(e) => setSearch(e.target.value)}
              placeholder="Search students..." className="flex-1 max-w-xs bg-subtle border border-[rgba(255,255,255,0.07)] rounded-pill px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent" />
          </div>

          {/* Grade Matrix (PRD §8 F-ASSESS-06) */}
          <GlassCard hover={false} padding="none">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead>
                  <tr className="border-b border-[rgba(255,255,255,0.07)]">
                    <th className="text-left px-4 py-3 text-xs text-text-muted font-mono uppercase sticky left-0 bg-[rgba(255,255,255,0.03)]">Student</th>
                    {assessmentCols.map((col) => (
                      <th key={col} className="text-center px-3 py-3 text-xs text-text-muted font-mono uppercase">{col}</th>
                    ))}
                    <th className="text-center px-3 py-3 text-xs text-text-muted font-mono uppercase">Average</th>
                    <th className="text-center px-3 py-3 text-xs text-text-muted font-mono uppercase">Grade</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((student) => {
                    const scores = [student.quiz1, student.quiz2, student.assignment1, student.midterm, student.final, student.participation];
                    const validScores = scores.filter((s) => s !== null) as number[];
                    const avg = validScores.length > 0 ? Math.round(validScores.reduce((a, b) => a + b, 0) / validScores.length) : 0;
                    const grade = getLetterGrade(avg);
                    return (
                      <tr key={student.email} className="border-b border-[rgba(255,255,255,0.04)] hover:bg-elevated/50 transition-colors">
                        <td className="px-4 py-3 sticky left-0 bg-[rgba(255,255,255,0.03)]">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-brand-violet flex items-center justify-center text-white text-[10px] font-bold">{student.name[0]}</div>
                            <div>
                              <p className="text-sm font-body text-text-primary">{student.name}</p>
                              <p className="text-[10px] text-text-muted">{student.email}</p>
                            </div>
                          </div>
                        </td>
                        {scores.map((score, i) => (
                          <td key={i} className="text-center px-3 py-3">
                            <span className={`text-sm font-mono ${getScoreColor(score)}`}>
                              {score !== null ? score : "—"}
                            </span>
                          </td>
                        ))}
                        <td className="text-center px-3 py-3">
                          <span className={`text-sm font-mono font-bold ${getScoreColor(avg)}`}>{avg}%</span>
                        </td>
                        <td className="text-center px-3 py-3">
                          <span className={`text-sm font-display font-bold ${grade.color}`}>{grade.letter}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
