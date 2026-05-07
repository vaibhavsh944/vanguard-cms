"use client";

import React from "react";
import Link from "next/link";
import LightBeamButton from "@/components/ui/LightBeamButton";
import GlassCard from "@/components/ui/GlassCard";
import AvatarStack from "@/components/ui/AvatarStack";
import EchoStack from "@/components/special/EchoStack";
import TextPressure from "@/components/special/TextPressure";
import CardSwap from "@/components/special/CardSwap";
import FaultyTerminal from "@/components/special/FaultyTerminal";
import NeuralLines from "@/components/special/NeuralLines";

const courseCards = [
  { title: "Advanced React Patterns", instructor: "Sarah Chen", image: "", tag: "Featured" },
  { title: "Machine Learning Foundations", instructor: "Dr. Amir Khan", image: "", tag: "Popular" },
  { title: "System Design Masterclass", instructor: "Alex Rivera", image: "", tag: "New" },
  { title: "Full-Stack TypeScript", instructor: "Priya Patel", image: "", tag: "Trending" },
];

const stats = [
  { value: "12K+", label: "Students" },
  { value: "340", label: "Courses" },
  { value: "94%", label: "Completion" },
  { value: "4.9★", label: "Rating" },
];

const features = [
  { icon: "◎", title: "AI-Powered Learning", desc: "Personalized AI tutor adapts to your learning style with course-aware context." },
  { icon: "●", title: "Live Sessions", desc: "Interactive classrooms with real-time polls, whiteboard, and office hours." },
  { icon: "★", title: "Certified Outcomes", desc: "Earn verified certificates with QR validation and LinkedIn integration." },
];

const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    features: ["5 courses", "AI Tutor (100 msgs/mo)", "Community forums", "Basic certificates"],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/month",
    features: ["Unlimited courses", "AI Tutor unlimited", "Live sessions", "Premium certificates", "Priority support", "Offline access"],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: ["Everything in Pro", "SSO / SAML / LDAP", "Custom branding", "API access", "Dedicated support", "SLA guarantee"],
    highlighted: false,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-base">
      {/* ─── Section 1: Navbar ─── */}
      <nav className="fixed top-0 left-0 right-0 h-20 bg-base/90 backdrop-blur-xl z-50 border-b border-[rgba(255,255,255,0.05)]">
        <div className="max-w-content mx-auto h-full flex items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-sm bg-accent flex items-center justify-center">
              <span className="font-display font-bold text-text-inverse text-sm">V</span>
            </div>
            <span className="font-display font-bold text-text-primary tracking-wide">VANGUARD</span>
            <span className="text-text-muted text-xs font-mono">· CMS</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {["Features", "Pricing", "For Instructors", "AI Tutor"].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-sm text-text-secondary hover:text-text-primary transition-colors font-body">
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm text-text-secondary hover:text-text-primary transition-colors font-body">
              Log In
            </Link>
            <Link href="/signup">
              <LightBeamButton size="sm">Start Free</LightBeamButton>
            </Link>
          </div>
        </div>
      </nav>

      {/* ─── Section 2: Hero ─── */}
      <section className="relative min-h-screen flex items-center pt-20">
        <FaultyTerminal className="absolute inset-0" tint="#c4ff00" brightness={0.15} />
        <div className="relative z-10 max-w-content mx-auto px-6 grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
          {/* Left (60%) */}
          <div className="lg:col-span-3 space-y-6">
            <p className="font-mono text-xs text-accent uppercase tracking-[0.2em]">
              Next-Gen Learning Platform
            </p>
            <TextPressure
              text="MASTER YOUR CRAFT"
              className="text-hero leading-[0.95] text-text-primary"
            />
            <p className="text-lg text-text-secondary font-body max-w-lg">
              AI-powered courses. Live sessions. Real results. Join the most premium learning experience available.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/signup">
                <LightBeamButton size="lg">Start Learning Free</LightBeamButton>
              </Link>
              <LightBeamButton size="md" variant="ghost">
                ▶ Watch Demo
              </LightBeamButton>
            </div>
            <div className="flex items-center gap-3 pt-2">
              <AvatarStack
                avatars={[
                  { name: "Riya" }, { name: "Alex" }, { name: "Chen" },
                  { name: "Maria" }, { name: "James" },
                ]}
                size={32}
              />
              <p className="text-sm text-text-muted font-body">
                <span className="text-text-primary font-semibold">12,000+</span> students enrolled
              </p>
            </div>
          </div>

          {/* Right (40%) */}
          <div className="lg:col-span-2 hidden lg:block">
            <CardSwap cards={courseCards} />
          </div>
        </div>
      </section>

      {/* ─── Section 3: Stats Bar ─── */}
      <section className="bg-surface py-12">
        <div className="max-w-content mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <EchoStack text={stat.value} className="text-4xl md:text-hero mb-2" />
              <p className="text-sm text-text-secondary font-body">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── Section 4: Philosophy ─── */}
      <section className="py-24">
        <div className="max-w-content mx-auto px-6">
          <div className="text-center mb-16">
            <div className="w-px h-16 bg-[rgba(255,255,255,0.1)] mx-auto mb-8" />
            <p className="text-3xl md:text-4xl font-display font-light italic text-text-primary">
              &ldquo;Learn differently.&rdquo;
            </p>
            <div className="w-px h-16 bg-[rgba(255,255,255,0.1)] mx-auto mt-8" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((f) => (
              <GlassCard key={f.title} className="text-center">
                <div className="w-16 h-16 rounded-lg bg-elevated flex items-center justify-center text-2xl mx-auto mb-4
                  group-hover:rotate-12 transition-transform duration-300">
                  {f.icon}
                </div>
                <h3 className="font-display font-semibold text-lg text-text-primary mb-2">{f.title}</h3>
                <p className="text-sm text-text-secondary font-body">{f.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Section 5: Feature Showcase ─── */}
      <section id="features" className="py-24 bg-surface">
        <div className="max-w-content mx-auto px-6">
          <EchoStack text="FEATURES" as="h2" className="text-3xl mb-4" />
          <p className="text-text-secondary font-body mb-12 max-w-lg">
            Everything you need to teach, learn, and grow — powered by cutting-edge AI.
          </p>

          <div className="grid grid-cols-12 gap-4 auto-rows-[200px]">
            {/* Large: AI Tutor */}
            <div className="col-span-12 md:col-span-8 row-span-2 glass-card rounded-lg p-8 relative overflow-hidden group">
              <div className="absolute inset-0 opacity-20">
                <NeuralLines />
              </div>
              <div className="relative z-10">
                <span className="text-xs font-mono text-gold uppercase tracking-wider">Powered by Gemini</span>
                <h3 className="font-display font-bold text-2xl text-text-primary mt-2 mb-3">AI Tutor</h3>
                <p className="text-text-secondary font-body max-w-md">
                  Course-aware AI that understands your curriculum. Get instant answers, explanations, and study recommendations.
                </p>
                <div className="mt-6 bg-elevated rounded-md p-4 max-w-sm">
                  <p className="text-xs text-accent font-mono mb-2">VANGUARD AI</p>
                  <p className="text-sm text-text-primary font-body">
                    A closure is a function that remembers variables from its outer scope, even after that scope has finished executing...
                  </p>
                </div>
              </div>
            </div>

            {/* Vertical: Success Story */}
            <div className="col-span-12 md:col-span-4 row-span-2 glass-card rounded-lg p-6 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-brand-emerald uppercase tracking-wider">Student Stories</span>
                <p className="text-lg text-text-primary font-body mt-4 italic">
                  &ldquo;Vanguard transformed how I approach learning. The AI tutor felt like having a personal mentor.&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-3 mt-4">
                <div className="w-10 h-10 rounded-full bg-brand-emerald flex items-center justify-center text-white text-sm font-bold">P</div>
                <div>
                  <p className="text-sm font-body text-text-primary">Priya Mehta</p>
                  <p className="text-xs text-text-muted">ML Engineer at Google</p>
                </div>
              </div>
            </div>

            {/* Wide: Live Classroom */}
            <div className="col-span-12 md:col-span-7 glass-card rounded-lg p-6 relative overflow-hidden group">
              <span className="text-xs font-mono text-brand-rose uppercase tracking-wider">Real-Time</span>
              <h3 className="font-display font-semibold text-xl text-text-primary mt-2">Live Classroom</h3>
              <p className="text-sm text-text-secondary font-body mt-2">
                Integrated Zoom & Meet with polls, whiteboard, and session recordings.
              </p>
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-brand-rose animate-pulse" />
                <span className="text-xs text-brand-rose font-mono font-bold">LIVE</span>
              </div>
            </div>

            {/* Certificate */}
            <div className="col-span-12 md:col-span-5 glass-card rounded-lg p-6 flex items-center gap-4">
              <div className="w-16 h-16 rounded-full border-2 border-gold flex items-center justify-center">
                <span className="text-2xl">🎓</span>
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg text-text-primary">Verified Certificates</h3>
                <p className="text-sm text-text-secondary font-body">QR-verified, shareable on LinkedIn</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Section 6: AI Tutor Teaser ─── */}
      <section id="ai-tutor" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-30" />
        <div className="max-w-content mx-auto px-6 relative z-10">
          <div className="text-center mb-12">
            <EchoStack text="MEET YOUR AI TUTOR" as="h2" className="text-3xl mb-4" />
            <p className="text-text-secondary font-body max-w-lg mx-auto">
              Powered by <span className="text-gold font-semibold">Gemini</span> — your personal AI teaching assistant
              that understands every course on the platform.
            </p>
          </div>

          <div className="relative max-w-2xl mx-auto">
            <div className="absolute inset-0 -m-12 opacity-30">
              <NeuralLines />
            </div>
            <GlassCard className="relative z-10" padding="lg">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center">
                  <span className="text-gold text-sm">◎</span>
                </div>
                <span className="font-display font-bold text-sm text-text-primary">VANGUARD AI</span>
                <span className="ml-auto px-2 py-0.5 rounded-pill bg-gold/10 text-gold text-[10px] font-mono">
                  Powered by Gemini
                </span>
              </div>

              <div className="space-y-4">
                {/* User message */}
                <div className="flex justify-end">
                  <div className="bg-accent text-text-inverse px-4 py-2.5 rounded-lg rounded-tr-sm max-w-xs">
                    <p className="text-sm font-body">Can you explain closures in JavaScript?</p>
                  </div>
                </div>
                {/* AI response */}
                <div className="flex justify-start">
                  <div className="glass-card p-4 max-w-sm !transform-none !shadow-none">
                    <p className="text-sm font-body text-text-primary">
                      A <span className="text-accent">closure</span> is a function that remembers variables from its outer
                      (enclosing) scope, even after that scope has finished executing. Think of it as the function carrying
                      a &ldquo;backpack&rdquo; of variables...
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-[10px] text-text-muted font-mono">Cited:</span>
                      <span className="px-2 py-0.5 rounded bg-elevated text-xs text-accent font-body">Lesson 3.8: Scopes</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex gap-2">
                {["What are practical use cases?", "Show me an example", "How about in Python?"].map((q) => (
                  <span key={q} className="px-3 py-1.5 rounded-pill border border-[rgba(255,255,255,0.1)]
                    text-xs text-text-secondary font-body hover:border-accent hover:text-accent
                    transition-colors cursor-pointer">
                    {q}
                  </span>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      {/* ─── Section 7: Pricing ─── */}
      <section id="pricing" className="py-24 bg-surface">
        <div className="max-w-content mx-auto px-6">
          <div className="text-center mb-12">
            <EchoStack text="PRICING" as="h2" className="text-3xl mb-4" />
            <p className="text-text-secondary font-body">Simple, transparent pricing. No surprises.</p>
            {/* Toggle */}
            <div className="flex items-center justify-center gap-3 mt-6">
              <span className="text-sm text-text-primary font-body">Monthly</span>
              <div className="w-12 h-6 rounded-pill bg-accent/20 relative cursor-pointer">
                <div className="absolute left-1 top-1 w-4 h-4 rounded-full bg-accent transition-transform" />
              </div>
              <span className="text-sm text-text-muted font-body">Annual <span className="text-accent text-xs">-20%</span></span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-lg p-6 border transition-all duration-300 ${
                  plan.highlighted
                    ? "border-accent bg-[rgba(196,255,0,0.03)] scale-105 shadow-[0_0_60px_rgba(196,255,0,0.08)]"
                    : "border-[rgba(255,255,255,0.08)] bg-surface hover:border-[rgba(255,255,255,0.15)]"
                }`}
              >
                {plan.highlighted && (
                  <span className="inline-block px-3 py-1 rounded-pill bg-accent text-text-inverse text-xs font-display font-semibold mb-4">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display font-bold text-xl text-text-primary">{plan.name}</h3>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-display font-bold text-text-primary">{plan.price}</span>
                  <span className="text-sm text-text-muted font-body">{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-text-secondary font-body">
                      <span className="text-accent text-xs">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <LightBeamButton
                  size="md"
                  className="w-full"
                  gradientColors={plan.highlighted ? ["#c4ff00", "#8fb300", "#c4ff00"] : ["#8b5cf6", "#06b6d4", "#8b5cf6"]}
                >
                  {plan.name === "Enterprise" ? "Contact Sales" : "Get Started"}
                </LightBeamButton>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Section 8: Service Cards ─── */}
      <section className="py-24">
        <div className="max-w-content mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "For Students", desc: "Access world-class courses with AI-powered personalization.", icon: "📚" },
            { title: "For Instructors", desc: "Build, publish, and monetize courses with powerful tools.", icon: "🎓" },
            { title: "For Institutions", desc: "Enterprise-grade LMS with SSO, compliance, and analytics.", icon: "🏛" },
          ].map((card) => (
            <GlassCard key={card.title} className="group cursor-pointer">
              <div className="w-16 h-16 rounded-lg bg-elevated flex items-center justify-center text-3xl mb-4
                group-hover:rotate-12 transition-transform duration-300">
                {card.icon}
              </div>
              <h3 className="font-display font-semibold text-xl text-text-primary mb-2">{card.title}</h3>
              <p className="text-sm text-text-secondary font-body">{card.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* ─── Section 9: Footer ─── */}
      <footer className="bg-surface border-t border-[rgba(255,255,255,0.07)] py-16">
        <div className="max-w-content mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-sm bg-accent flex items-center justify-center">
                  <span className="font-display font-bold text-text-inverse text-sm">V</span>
                </div>
                <span className="font-display font-bold text-text-primary">VANGUARD</span>
              </div>
              <p className="text-sm text-text-secondary font-body mb-4">
                The most premium AI-native learning platform. Built for those who refuse to settle.
              </p>
              <div className="flex gap-3">
                {["𝕏", "in", "▶", "◆"].map((icon, i) => (
                  <div key={i} className="w-9 h-9 rounded-full border border-[rgba(255,255,255,0.1)]
                    flex items-center justify-center text-text-muted hover:text-accent hover:border-accent
                    transition-colors cursor-pointer text-sm">
                    {icon}
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h4 className="font-display font-semibold text-sm text-text-primary mb-4 uppercase tracking-wider">Navigation</h4>
              <ul className="space-y-2">
                {["Courses", "AI Tutor", "Live Sessions", "Certificates", "Pricing"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors font-body">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-display font-semibold text-sm text-text-primary mb-4 uppercase tracking-wider">Company</h4>
              <ul className="space-y-2">
                {["About", "Careers", "Blog", "Press", "Contact"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors font-body">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-display font-semibold text-sm text-text-primary mb-4 uppercase tracking-wider">Stay Updated</h4>
              <p className="text-sm text-text-secondary font-body mb-3">Get the latest on courses and AI features.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  className="flex-1 bg-subtle border border-[rgba(255,255,255,0.07)] rounded-pill
                    px-4 py-2 text-sm text-text-primary placeholder:text-text-muted
                    focus:outline-none focus:border-accent transition-colors"
                />
                <button className="w-10 h-10 rounded-full bg-accent flex items-center justify-center
                  text-text-inverse hover:bg-accent-dim transition-colors text-lg">
                  →
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-[rgba(255,255,255,0.07)] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-text-muted font-body">© 2025 Vanguard CMS. All rights reserved.</p>
            <div className="flex gap-6">
              {["Privacy", "Terms", "Cookies"].map((item) => (
                <a key={item} href="#" className="text-xs text-text-muted hover:text-text-primary transition-colors font-body">
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
