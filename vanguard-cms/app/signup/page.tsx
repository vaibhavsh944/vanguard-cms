"use client";

import React, { useState } from "react";
import Link from "next/link";
import LightBeamButton from "@/components/ui/LightBeamButton";
import DarkInput from "@/components/ui/DarkInput";
import FaultyTerminal from "@/components/special/FaultyTerminal";
import EchoStack from "@/components/special/EchoStack";

const tags = [
  "Web Dev", "ML", "Data Science", "Mobile", "Cloud",
  "Security", "UI/UX", "DevOps", "Blockchain", "Game Dev", "AI/NLP", "System Design",
];

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const toggle = (t: string) => setInterests((p) => p.includes(t) ? p.filter((x) => x !== t) : [...p, t]);

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center">
        <FaultyTerminal className="absolute inset-0" tint="#c4ff00" brightness={0.2} />
        <div className="relative z-10 text-center px-12">
          <EchoStack text="VANGUARD" as="h1" className="text-hero mb-6" />
          <p className="text-lg text-text-secondary font-body max-w-md mx-auto">
            Join 12,000+ learners on the most premium AI-native learning platform.
          </p>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-base">
        <div className="w-full max-w-md space-y-8">
          {/* Progress */}
          <div className="flex items-center justify-center gap-3">
            {[1, 2, 3].map((s) => (
              <React.Fragment key={s}>
                <div className={`w-3 h-3 rounded-full transition-all ${s <= step ? "bg-accent" : "bg-elevated"}`} />
                {s < 3 && <div className={`w-8 h-0.5 ${s < step ? "bg-accent" : "bg-elevated"}`} />}
              </React.Fragment>
            ))}
          </div>

          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-3xl font-display font-bold text-text-primary">Create account</h1>
              <DarkInput label="Email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              <DarkInput label="Password" type="password" placeholder="Min 8 chars" value={password} onChange={(e) => setPassword(e.target.value)} />
              <LightBeamButton size="lg" className="w-full" onClick={() => setStep(2)}>Continue</LightBeamButton>
              <p className="text-center text-sm text-text-secondary">
                Have an account? <Link href="/login" className="text-accent font-semibold">Sign in</Link>
              </p>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-3xl font-display font-bold text-text-primary">About you</h1>
              <DarkInput label="Full Name" placeholder="Riya Sharma" value={name} onChange={(e) => setName(e.target.value)} />
              <p className="text-sm text-text-secondary font-medium">I am a...</p>
              <div className="grid grid-cols-3 gap-3">
                {[{ id: "student", icon: "📚", label: "Student" }, { id: "instructor", icon: "🎓", label: "Instructor" }, { id: "institution", icon: "🏛", label: "Institution" }].map((r) => (
                  <button key={r.id} onClick={() => setRole(r.id)} className={`p-4 rounded-md border text-center transition-all ${role === r.id ? "border-accent bg-accent/5" : "border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.15)]"}`}>
                    <span className="text-2xl block mb-1">{r.icon}</span>
                    <span className="text-sm font-display font-semibold text-text-primary">{r.label}</span>
                  </button>
                ))}
              </div>
              <div className="flex gap-3">
                <LightBeamButton size="md" variant="ghost" onClick={() => setStep(1)} className="flex-1">Back</LightBeamButton>
                <LightBeamButton size="md" className="flex-1" onClick={() => setStep(3)}>Continue</LightBeamButton>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <h1 className="text-3xl font-display font-bold text-text-primary">Your interests</h1>
              <div className="flex flex-wrap gap-2">
                {tags.map((t) => (
                  <button key={t} onClick={() => toggle(t)} className={`px-4 py-2 rounded-pill text-sm transition-all ${interests.includes(t) ? "bg-accent text-text-inverse font-semibold" : "border border-[rgba(255,255,255,0.1)] text-text-secondary hover:border-accent hover:text-accent"}`}>{t}</button>
                ))}
              </div>
              <div className="flex gap-3">
                <LightBeamButton size="md" variant="ghost" onClick={() => setStep(2)} className="flex-1">Back</LightBeamButton>
                <LightBeamButton size="lg" className="flex-1" loading={loading} onClick={() => { setLoading(true); setTimeout(() => { window.location.href = "/dashboard"; }, 1500); }}>Create Account</LightBeamButton>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
