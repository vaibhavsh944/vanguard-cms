"use client";

import React, { useState, useRef, useEffect } from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";

const conversations = [
  { id: "c1", name: "Sarah Chen", role: "Instructor", lastMsg: "Great question about hooks!", time: "2m ago", unread: 2, color: "#8b5cf6", online: true },
  { id: "c2", name: "Study Group: React", role: "Group", lastMsg: "Alex: Anyone up for a review session?", time: "15m ago", unread: 0, color: "#06b6d4", online: false },
  { id: "c3", name: "Dr. Amir Khan", role: "Instructor", lastMsg: "Your assignment feedback is ready.", time: "1h ago", unread: 1, color: "#10b981", online: false },
  { id: "c4", name: "Priya Patel", role: "Student", lastMsg: "Thanks for the study notes!", time: "3h ago", unread: 0, color: "#f59e0b", online: true },
  { id: "c5", name: "Support Team", role: "System", lastMsg: "Ticket #1234 has been resolved.", time: "1d ago", unread: 0, color: "#f43f5e", online: false },
];

const chatMessages = [
  { id: 1, sender: "Sarah Chen", isSelf: false, text: "Hey Riya! I noticed your submission on the compound components module.", time: "10:32 AM" },
  { id: 2, sender: "Riya", isSelf: true, text: "Hi Sarah! Yes, I had some questions about the Context-based approach.", time: "10:34 AM" },
  { id: 3, sender: "Sarah Chen", isSelf: false, text: "Sure! The key insight is that Context lets you share state implicitly between parent and children without explicit props. Think of it as a 'hidden channel'.", time: "10:35 AM" },
  { id: 4, sender: "Riya", isSelf: true, text: "That makes sense! So the parent 'provides' and children 'consume' — similar to dependency injection?", time: "10:37 AM" },
  { id: 5, sender: "Sarah Chen", isSelf: false, text: "Exactly! Great analogy. Here's a tip: always memoize your context value to prevent unnecessary re-renders. I cover this in Lesson 3.8.", time: "10:38 AM" },
];

export default function MessagesPage() {
  const [activeChat, setActiveChat] = useState("c1");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState(chatMessages);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  const send = () => {
    if (!input.trim()) return;
    setMessages([...messages, { id: Date.now(), sender: "Riya", isSelf: true, text: input, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }]);
    setInput("");
  };

  const active = conversations.find((c) => c.id === activeChat)!;

  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="student" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header h-[calc(100vh-var(--header-height))] flex">
          {/* Conversation List */}
          <div className="w-80 border-r border-[rgba(255,255,255,0.07)] flex flex-col bg-surface">
            <div className="p-4 border-b border-[rgba(255,255,255,0.07)]">
              <input placeholder="Search messages..." className="w-full bg-subtle border border-[rgba(255,255,255,0.07)] rounded-pill px-4 py-2 text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent" />
            </div>
            <div className="flex-1 overflow-y-auto">
              {conversations.map((c) => (
                <button key={c.id} onClick={() => setActiveChat(c.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${activeChat === c.id ? "bg-elevated" : "hover:bg-elevated/50"}`}>
                  <div className="relative shrink-0">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ background: c.color }}>{c.name[0]}</div>
                    {c.online && <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-success border-2 border-surface" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <p className="text-sm font-body text-text-primary font-medium truncate">{c.name}</p>
                      <span className="text-[10px] text-text-muted shrink-0">{c.time}</span>
                    </div>
                    <p className="text-xs text-text-muted truncate">{c.lastMsg}</p>
                  </div>
                  {c.unread > 0 && <span className="w-5 h-5 rounded-full bg-accent flex items-center justify-center text-[10px] text-text-inverse font-bold shrink-0">{c.unread}</span>}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {/* Chat Header */}
            <div className="h-16 border-b border-[rgba(255,255,255,0.07)] flex items-center justify-between px-6 bg-surface shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ background: active.color }}>{active.name[0]}</div>
                <div>
                  <p className="text-sm font-body text-text-primary font-semibold">{active.name}</p>
                  <p className="text-[10px] text-text-muted">{active.role}{active.online ? " · Online" : ""}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="w-8 h-8 rounded-full hover:bg-elevated flex items-center justify-center text-text-muted hover:text-text-primary transition-colors text-sm">📞</button>
                <button className="w-8 h-8 rounded-full hover:bg-elevated flex items-center justify-center text-text-muted hover:text-text-primary transition-colors text-sm">📹</button>
                <button className="w-8 h-8 rounded-full hover:bg-elevated flex items-center justify-center text-text-muted hover:text-text-primary transition-colors text-sm">⋯</button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.isSelf ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-md ${msg.isSelf ? "bg-accent text-text-inverse rounded-2xl rounded-br-sm px-4 py-2.5" : "bg-[rgba(255,255,255,0.04)] border border-[rgba(255,255,255,0.08)] rounded-2xl rounded-bl-sm px-4 py-2.5"}`}>
                    <p className="text-sm font-body">{msg.text}</p>
                    <p className={`text-[9px] mt-1 ${msg.isSelf ? "text-text-inverse/60" : "text-text-muted"}`}>{msg.time}</p>
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-[rgba(255,255,255,0.07)] bg-surface shrink-0">
              <div className="flex items-center gap-3">
                <button className="text-text-muted hover:text-text-primary transition-colors">📎</button>
                <input value={input} onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") send(); }}
                  placeholder="Type a message..." className="flex-1 bg-subtle border border-[rgba(255,255,255,0.07)] rounded-pill px-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent" />
                <button onClick={send} className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-text-inverse hover:bg-accent-dim transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19V5m0 0l-7 7m7-7l7 7" /></svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
