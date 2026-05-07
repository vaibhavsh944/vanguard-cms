"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import FaultyTerminal from "@/components/special/FaultyTerminal";
import EchoStack from "@/components/special/EchoStack";
import DarkInput from "@/components/ui/DarkInput";
import LightBeamButton from "@/components/ui/LightBeamButton";

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<"email" | "otp" | "reset">("email");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [timer, setTimer] = useState(600); // 10 min in seconds
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  /* OTP countdown (PRD §8 F-AUTH-04 — 10 min validity) */
  useEffect(() => {
    if (step !== "otp") return;
    const interval = setInterval(() => {
      setTimer((t) => { if (t <= 0) { clearInterval(interval); return 0; } return t - 1; });
    }, 1000);
    return () => clearInterval(interval);
  }, [step]);

  const handleOtpChange = (idx: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const updated = [...otp];
    updated[idx] = value;
    setOtp(updated);
    /* Auto-advance (PRD §6 PAGE 2) */
    if (value && idx < 5) inputRefs.current[idx + 1]?.focus();
  };

  const handleOtpKeyDown = (idx: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const formatTime = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <div className="min-h-screen flex">
      {/* Left: FaultyTerminal (PRD §6 PAGE 2) */}
      <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center overflow-hidden">
        <FaultyTerminal className="absolute inset-0" tint="#c4ff00" brightness={0.2} />
        <div className="relative z-10 text-center px-12">
          <EchoStack text="VANGUARD" className="text-6xl mb-4" />
          <p className="text-text-secondary font-body text-lg">Reset your password securely.</p>
        </div>
      </div>

      {/* Right: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center bg-surface px-8">
        <div className="w-full max-w-md">
          {step === "email" && (
            <div className="animate-fade-in">
              <h1 className="text-3xl font-display font-bold text-text-primary mb-2">Forgot Password</h1>
              <p className="text-text-secondary font-body mb-8">Enter your email to receive a 6-digit verification code.</p>
              <DarkInput label="Email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
              <LightBeamButton size="md" className="w-full mt-6" onClick={() => setStep("otp")}>
                Send OTP
              </LightBeamButton>
              <p className="text-center mt-6 text-sm text-text-muted font-body">
                Remember your password?{" "}
                <Link href="/login" className="text-accent hover:underline">Sign In</Link>
              </p>
            </div>
          )}

          {step === "otp" && (
            <div className="animate-fade-in">
              <h1 className="text-3xl font-display font-bold text-text-primary mb-2">Enter OTP</h1>
              <p className="text-text-secondary font-body mb-2">
                We sent a code to <span className="text-text-primary">{email}</span>
              </p>
              <p className={`text-sm font-mono mb-8 ${timer <= 60 ? "text-error" : "text-accent"}`}>
                Valid for {formatTime(timer)}
              </p>

              {/* 6-digit OTP grid (PRD §6 PAGE 2) */}
              <div className="flex gap-3 justify-center mb-8">
                {otp.map((digit, i) => (
                  <input key={i} ref={(el) => { inputRefs.current[i] = el; }}
                    type="text" inputMode="numeric" maxLength={1}
                    value={digit} onChange={(e) => handleOtpChange(i, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(i, e)}
                    className="w-14 h-16 bg-subtle border border-[rgba(255,255,255,0.07)] rounded-md text-center text-2xl font-display font-bold text-text-primary
                      focus:outline-none focus:border-accent focus:shadow-[0_0_0_3px_rgba(196,255,0,0.1)] transition-all" />
                ))}
              </div>

              <LightBeamButton size="md" className="w-full" onClick={() => setStep("reset")}
                disabled={otp.some((d) => !d)}>
                Verify OTP
              </LightBeamButton>

              <p className="text-center mt-4 text-sm text-text-muted font-body">
                Didn&apos;t receive it?{" "}
                <button className="text-accent hover:underline" onClick={() => setTimer(600)}>Resend</button>
              </p>
            </div>
          )}

          {step === "reset" && (
            <div className="animate-fade-in">
              <h1 className="text-3xl font-display font-bold text-text-primary mb-2">New Password</h1>
              <p className="text-text-secondary font-body mb-8">Choose a strong password. Min 8 characters.</p>
              <div className="space-y-4">
                <DarkInput label="New Password" type="password" placeholder="Min 8 chars, 1 uppercase, 1 number" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
                <DarkInput label="Confirm Password" type="password" placeholder="Re-enter password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)}
                  error={confirmPassword && newPassword !== confirmPassword ? "Passwords do not match" : undefined} />
              </div>
              <LightBeamButton size="md" className="w-full mt-6">
                Reset Password
              </LightBeamButton>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
