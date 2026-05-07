"use client";

import React, { useState, useRef, useEffect } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";
import NeuralLines from "@/components/special/NeuralLines";

interface Message {
  role: "user" | "ai";
  content: string;
  timestamp: string;
  citations?: string[];
}

const initialMessages: Message[] = [
  { role: "ai", content: "Hello! I'm your AI Tutor powered by Gemini. I have context about all your enrolled courses. Ask me anything about your curriculum, and I'll help you understand.", timestamp: "Just now" },
];

const suggestions = [
  "Explain React Server Components",
  "What is gradient descent?",
  "Compare SQL vs NoSQL",
  "How does OAuth 2.0 work?",
];

export default function AiTutorPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: "user", content: text, timestamp: "Just now" };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responses: Record<string, string> = {
        default: `Great question about "${text.slice(0, 40)}..." Let me explain:\n\nThis concept is fundamental to understanding modern software architecture. Here are the key points:\n\n1. **Core Principle**: It works by establishing a clear separation of concerns between different layers.\n\n2. **Implementation**: In practice, you'd implement this using well-defined interfaces and dependency injection.\n\n3. **Best Practice**: Always ensure proper error handling and consider edge cases.\n\nWould you like me to show a code example or dive deeper into any of these points?`,
      };

      const aiMsg: Message = {
        role: "ai",
        content: responses.default,
        timestamp: "Just now",
        citations: ["Module 3: Architecture Patterns", "Lesson 3.5: Design Principles"],
      };
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="student" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header h-[calc(100vh-var(--header-height))] flex flex-col relative">
          {/* Neural Lines Background */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <NeuralLines />
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-6 py-6 relative z-10">
            <div className="max-w-3xl mx-auto space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fade-in`}>
                  {msg.role === "ai" && (
                    <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold text-sm mr-3 mt-1 shrink-0">
                      ◎
                    </div>
                  )}
                  <div className={`max-w-lg ${
                    msg.role === "user"
                      ? "bg-accent text-text-inverse px-5 py-3 rounded-2xl rounded-br-sm"
                      : "bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] px-5 py-4 rounded-2xl rounded-bl-sm"
                  }`}>
                    <p className="text-sm font-body whitespace-pre-line">{msg.content}</p>
                    {msg.citations && msg.citations.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {msg.citations.map((c, j) => (
                          <span key={j} className="px-2 py-0.5 rounded bg-[rgba(196,255,0,0.1)] text-[10px] text-accent font-mono cursor-pointer hover:bg-accent/20 transition-colors">
                            📎 {c}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-3 animate-fade-in">
                  <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center text-gold text-sm">◎</div>
                  <div className="bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] px-5 py-3 rounded-2xl">
                    <div className="flex gap-1.5">
                      {[0, 1, 2].map((d) => (
                        <div key={d} className="w-2 h-2 rounded-full bg-text-muted animate-bounce" style={{ animationDelay: `${d * 150}ms` }} />
                      ))}
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Suggestions */}
          {messages.length <= 1 && (
            <div className="px-6 pb-2 relative z-10">
              <div className="max-w-3xl mx-auto flex flex-wrap gap-2 justify-center">
                {suggestions.map((s) => (
                  <button key={s} onClick={() => sendMessage(s)}
                    className="px-4 py-2 rounded-pill border border-[rgba(255,255,255,0.1)] text-xs text-text-secondary
                      hover:border-accent hover:text-accent transition-all font-body">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="px-6 pb-6 relative z-10">
            <div className="max-w-3xl mx-auto">
              <GlassCard padding="none" hover={false} className="!rounded-xl">
                <div className="flex items-end gap-3 p-3">
                  <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(input); } }}
                    placeholder="Ask me anything about your courses..."
                    className="flex-1 bg-transparent resize-none text-sm text-text-primary placeholder:text-text-muted
                      font-body focus:outline-none min-h-[40px] max-h-[120px] py-2"
                    rows={1}
                  />
                  <button
                    onClick={() => sendMessage(input)}
                    disabled={!input.trim() || isTyping}
                    className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-text-inverse
                      disabled:opacity-30 hover:bg-accent-dim transition-all shrink-0"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19V5m0 0l-7 7m7-7l7 7" />
                    </svg>
                  </button>
                </div>
              </GlassCard>
              <p className="text-center text-[10px] text-text-muted font-mono mt-2">
                Powered by Gemini · Course-aware responses · Enter to send
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
