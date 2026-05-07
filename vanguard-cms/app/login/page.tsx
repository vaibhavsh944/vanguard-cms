"use client";

import React, { useState } from "react";
import Link from "next/link";
import LightBeamButton from "@/components/ui/LightBeamButton";
import DarkInput from "@/components/ui/DarkInput";
import EchoStack from "@/components/special/EchoStack";
import FaultyTerminal from "@/components/special/FaultyTerminal";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate login
    setTimeout(() => {
      setLoading(false);
      window.location.href = "/dashboard";
    }, 1500);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel — FaultyTerminal */}
      <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center">
        <FaultyTerminal className="absolute inset-0" tint="#c4ff00" brightness={0.25} />
        <div className="relative z-10 text-center px-12">
          <EchoStack text="VANGUARD" as="h1" className="text-hero mb-6" />
          <p className="text-lg text-text-secondary font-body max-w-md mx-auto mb-8">
            The most premium AI-native learning platform. Built for those who refuse to settle.
          </p>

          {/* Floating stat badges */}
          <div className="flex justify-center gap-4 flex-wrap">
            {[
              { value: "12K+", label: "Students" },
              { value: "94%", label: "Completion" },
              { value: "4.9★", label: "Rating" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="px-4 py-2 rounded-pill bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)]
                  backdrop-blur-sm animate-float"
                style={{ animationDelay: `${Math.random() * 2}s` }}
              >
                <span className="text-sm font-display font-bold text-accent">{stat.value}</span>
                <span className="text-xs text-text-muted ml-1.5 font-body">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel — Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-base">
        <div className="w-full max-w-md space-y-8">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-sm bg-accent flex items-center justify-center">
              <span className="font-display font-bold text-text-inverse text-sm">V</span>
            </div>
            <span className="font-display font-bold text-text-primary">VANGUARD</span>
          </div>

          <div>
            <h1 className="text-3xl font-display font-bold text-text-primary">Welcome back</h1>
            <p className="text-text-secondary font-body mt-2">Sign in to continue your learning journey.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <DarkInput
              label="Email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              icon={
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              }
            />

            <DarkInput
              label="Password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              icon={
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              }
            />

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-[rgba(255,255,255,0.2)] bg-subtle text-accent
                    focus:ring-accent focus:ring-offset-0"
                />
                <span className="text-sm text-text-secondary font-body">Remember me</span>
              </label>
              <Link href="/forgot-password" className="text-sm text-accent hover:text-accent-dim transition-colors font-body">
                Forgot password?
              </Link>
            </div>

            <LightBeamButton
              size="lg"
              className="w-full"
              loading={loading}
              type="submit"
            >
              Sign In
            </LightBeamButton>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-[rgba(255,255,255,0.07)]" />
            <span className="text-xs text-text-muted font-body">OR</span>
            <div className="flex-1 h-px bg-[rgba(255,255,255,0.07)]" />
          </div>

          {/* Google OAuth */}
          <button className="w-full flex items-center justify-center gap-3 px-6 py-3 rounded-pill
            border border-[rgba(255,255,255,0.1)] bg-transparent text-text-primary
            hover:bg-elevated hover:border-[rgba(255,255,255,0.2)] transition-all duration-200 font-body text-sm">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google
          </button>

          <p className="text-center text-sm text-text-secondary font-body">
            Don&apos;t have an account?{" "}
            <Link href="/signup" className="text-accent hover:text-accent-dim transition-colors font-semibold">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
