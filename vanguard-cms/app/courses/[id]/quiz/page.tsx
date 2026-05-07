"use client";

import React, { useState, useEffect, useCallback } from "react";
import Sidebar from "@/components/layout/Sidebar";
import GlassCard from "@/components/ui/GlassCard";
import LightBeamButton from "@/components/ui/LightBeamButton";
import ProgressRing from "@/components/ui/ProgressRing";

const quiz = {
  title: "Compound Components Quiz",
  timeLimit: 900, // seconds
  questions: [
    { id: 1, type: "mcq", text: "What is the primary purpose of compound components in React?", options: ["A. To reduce bundle size", "B. To share implicit state between related components", "C. To improve server-side rendering", "D. To replace Redux"], correct: 1 },
    { id: 2, type: "mcq", text: "Which React API is commonly used to implement compound components?", options: ["A. useReducer", "B. React.memo", "C. React.createContext", "D. React.forwardRef"], correct: 2 },
    { id: 3, type: "mcq", text: "What is the benefit of using React.Children.map in compound components?", options: ["A. Better performance", "B. Implicit prop injection to children", "C. Automatic memoization", "D. Type safety"], correct: 1 },
    { id: 4, type: "true_false", text: "Compound components always require the use of React Context.", options: ["True", "False"], correct: 1 },
    { id: 5, type: "mcq", text: "In a compound component pattern, how do child components typically access shared state?", options: ["A. Props drilling", "B. Global state", "C. Context consumption", "D. Event emitters"], correct: 2 },
  ],
};

export default function QuizPage() {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(quiz.timeLimit);
  const [submitted, setSubmitted] = useState(false);
  const [flagged, setFlagged] = useState<number[]>([]);

  useEffect(() => {
    if (submitted || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [submitted, timeLeft]);

  useEffect(() => {
    if (timeLeft <= 0 && !submitted) handleSubmit();
  }, [timeLeft, submitted]);

  const handleSubmit = useCallback(() => {
    setSubmitted(true);
  }, []);

  const score = quiz.questions.reduce((acc, q) => acc + (answers[q.id] === q.correct ? 1 : 0), 0);
  const pct = Math.round((score / quiz.questions.length) * 100);
  const passed = pct >= 70;

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const q = quiz.questions[currentQ];

  if (submitted) {
    return (
      <div className="flex min-h-screen bg-base">
        <Sidebar role="student" />
        <div className="flex-1 ml-sidebar flex items-center justify-center p-8">
          <div className="max-w-lg w-full text-center page-enter">
            <ProgressRing value={pct} size={160} strokeWidth={10} color={passed ? "#4ade80" : "#f87171"}>
              <div>
                <span className="text-4xl font-display font-bold text-text-primary">{pct}%</span>
                <p className="text-xs text-text-muted mt-1">{score}/{quiz.questions.length}</p>
              </div>
            </ProgressRing>
            <h1 className={`text-3xl font-display font-bold mt-8 ${passed ? "text-success" : "text-error"}`}>
              {passed ? "🎉 Passed!" : "Keep Trying!"}
            </h1>
            <p className="text-text-secondary font-body mt-2 mb-8">
              {passed ? "Great work! You've demonstrated solid understanding." : "Review the material and try again."}
            </p>

            {/* Per-question breakdown */}
            <div className="space-y-2 text-left mb-8">
              {quiz.questions.map((question, i) => {
                const isCorrect = answers[question.id] === question.correct;
                return (
                  <div key={question.id} className={`flex items-center gap-3 px-4 py-3 rounded-md border ${isCorrect ? "border-success/20 bg-success/5" : "border-error/20 bg-error/5"}`}>
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${isCorrect ? "bg-success text-white" : "bg-error text-white"}`}>
                      {isCorrect ? "✓" : "✕"}
                    </span>
                    <p className="text-sm text-text-primary font-body flex-1 truncate">Q{i + 1}: {question.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex gap-3 justify-center">
              <LightBeamButton size="md" onClick={() => window.location.href = "/courses/react-patterns"}>Back to Course</LightBeamButton>
              {!passed && <LightBeamButton size="md" variant="ghost" onClick={() => { setSubmitted(false); setAnswers({}); setCurrentQ(0); setTimeLeft(quiz.timeLimit); }}>Retry</LightBeamButton>}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="student" />
      <div className="flex-1 ml-sidebar">
        <div className="flex h-screen">
          {/* Main Quiz Area */}
          <div className="flex-1 flex flex-col">
            {/* Top bar */}
            <div className="h-16 border-b border-[rgba(255,255,255,0.07)] flex items-center justify-between px-6 bg-surface">
              <h1 className="font-display font-semibold text-text-primary">{quiz.title}</h1>
              <div className="flex items-center gap-4">
                <ProgressRing value={(timeLeft / quiz.timeLimit) * 100} size={40} strokeWidth={3} color={timeLeft < 60 ? "#f87171" : "#c4ff00"}>
                  <span className={`text-[10px] font-mono ${timeLeft < 60 ? "text-error" : "text-accent"}`}>
                    {mins}:{secs.toString().padStart(2, "0")}
                  </span>
                </ProgressRing>
                <LightBeamButton size="sm" onClick={handleSubmit}>Submit Quiz</LightBeamButton>
              </div>
            </div>

            {/* Question */}
            <div className="flex-1 flex items-center justify-center p-8">
              <div className="max-w-2xl w-full animate-fade-in" key={currentQ}>
                <p className="text-xs text-text-muted font-mono mb-2 uppercase">{q.type === "true_false" ? "True / False" : "Multiple Choice"}</p>
                <h2 className="text-xl font-display font-semibold text-text-primary mb-8">
                  <span className="text-accent mr-2">Q{currentQ + 1}.</span>{q.text}
                </h2>
                <div className="space-y-3">
                  {q.options.map((opt, oi) => (
                    <button key={oi} onClick={() => setAnswers({ ...answers, [q.id]: oi })}
                      className={`w-full text-left px-5 py-4 rounded-md border transition-all duration-200 flex items-center gap-4 ${
                        answers[q.id] === oi
                          ? "border-accent bg-accent/5 shadow-[0_0_20px_rgba(196,255,0,0.08)]"
                          : "border-[rgba(255,255,255,0.08)] bg-surface hover:border-[rgba(255,255,255,0.2)]"
                      }`}>
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono ${
                        answers[q.id] === oi ? "bg-accent text-text-inverse" : "bg-elevated text-text-muted"
                      }`}>
                        {String.fromCharCode(65 + oi)}
                      </span>
                      <span className="text-sm font-body text-text-primary">{opt}</span>
                    </button>
                  ))}
                </div>

                {/* Navigation */}
                <div className="flex items-center justify-between mt-8">
                  <button onClick={() => setCurrentQ(Math.max(0, currentQ - 1))}
                    className="text-sm text-text-secondary hover:text-text-primary font-body transition-colors"
                    disabled={currentQ === 0}>
                    ← Previous
                  </button>
                  <button onClick={() => setFlagged((p) => p.includes(currentQ) ? p.filter((x) => x !== currentQ) : [...p, currentQ])}
                    className={`text-sm font-body transition-colors ${flagged.includes(currentQ) ? "text-warning" : "text-text-muted hover:text-warning"}`}>
                    {flagged.includes(currentQ) ? "⚑ Flagged" : "⚐ Flag"}
                  </button>
                  {currentQ < quiz.questions.length - 1 ? (
                    <button onClick={() => setCurrentQ(currentQ + 1)} className="text-sm text-accent hover:text-accent-dim font-body transition-colors">
                      Next →
                    </button>
                  ) : (
                    <LightBeamButton size="sm" onClick={handleSubmit}>Submit</LightBeamButton>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Question Nav Sidebar */}
          <div className="w-64 border-l border-[rgba(255,255,255,0.07)] bg-surface p-4">
            <p className="text-xs text-text-muted font-mono uppercase mb-3">Questions</p>
            <div className="grid grid-cols-5 gap-2">
              {quiz.questions.map((_, i) => (
                <button key={i} onClick={() => setCurrentQ(i)}
                  className={`w-10 h-10 rounded-md flex items-center justify-center text-xs font-mono transition-all ${
                    i === currentQ ? "bg-accent text-text-inverse"
                    : answers[quiz.questions[i].id] !== undefined ? "bg-brand-violet/20 text-brand-violet border border-brand-violet/30"
                    : flagged.includes(i) ? "bg-warning/10 text-warning border border-warning/30"
                    : "bg-elevated text-text-muted"
                  }`}>
                  {i + 1}
                </button>
              ))}
            </div>
            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-2 text-[10px] text-text-muted">
                <span className="w-3 h-3 rounded bg-brand-violet/20 border border-brand-violet/30" /> Answered
              </div>
              <div className="flex items-center gap-2 text-[10px] text-text-muted">
                <span className="w-3 h-3 rounded bg-warning/10 border border-warning/30" /> Flagged
              </div>
              <div className="flex items-center gap-2 text-[10px] text-text-muted">
                <span className="w-3 h-3 rounded bg-elevated" /> Unanswered
              </div>
            </div>
            <div className="mt-6 pt-4 border-t border-[rgba(255,255,255,0.07)]">
              <p className="text-xs text-text-muted font-body">{Object.keys(answers).length}/{quiz.questions.length} answered</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
