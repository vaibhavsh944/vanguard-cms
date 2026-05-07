"use client";

import React from "react";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import GlassCard from "@/components/ui/GlassCard";
import LightBeamButton from "@/components/ui/LightBeamButton";

const certs = [
  { course: "System Design Masterclass", instructor: "Alex Rivera", date: "Apr 15, 2026", code: "VG-SD-A3X9K2", grade: "A (95%)" },
  { course: "Python for Data Science", instructor: "Dr. Maya Patel", date: "Mar 20, 2026", code: "VG-PY-B7M2J4", grade: "B+ (88%)" },
  { course: "Web Security Fundamentals", instructor: "Olivia Brown", date: "Feb 8, 2026", code: "VG-WS-C1P5Q8", grade: "A- (91%)" },
];

export default function CertificatesPage() {
  return (
    <div className="flex min-h-screen bg-base">
      <Sidebar role="student" />
      <div className="flex-1 ml-sidebar">
        <Header />
        <div className="pt-header px-6 py-8 max-w-content mx-auto page-enter">
          <h1 className="text-3xl font-display font-bold text-text-primary mb-2">Certificates</h1>
          <p className="text-text-secondary font-body mb-8">Your verified achievements.</p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certs.map((cert) => (
              <div key={cert.code} className="group">
                {/* Certificate Preview */}
                <div className="relative rounded-lg overflow-hidden border border-gold/20 bg-gradient-to-br from-[#141414] to-[#0d0d0d] p-6 mb-3">
                  {/* Gold border accent */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-gold via-gold-light to-gold" />
                  
                  <div className="text-center py-4">
                    <p className="text-[10px] font-mono text-gold uppercase tracking-[0.3em] mb-3">Certificate of Completion</p>
                    <div className="w-10 h-10 rounded-full border-2 border-gold/40 flex items-center justify-center mx-auto mb-3">
                      <span className="text-gold text-lg">🎓</span>
                    </div>
                    <p className="text-xs text-text-muted font-body mb-1">This certifies that</p>
                    <p className="text-lg font-display font-bold text-text-primary mb-1">Riya Sharma</p>
                    <p className="text-xs text-text-muted font-body mb-2">has completed</p>
                    <p className="text-sm font-display font-semibold text-gold mb-4">{cert.course}</p>
                    <div className="flex justify-center gap-8 text-[9px] text-text-muted font-mono">
                      <span>{cert.date}</span>
                      <span>Grade: {cert.grade}</span>
                    </div>
                  </div>

                  {/* Bottom accents */}
                  <div className="absolute bottom-2 left-4 right-4 flex justify-between items-end">
                    <span className="text-[8px] font-mono text-text-muted/50">{cert.code}</span>
                    <div className="flex items-center gap-1">
                      <div className="w-5 h-5 rounded-sm bg-accent flex items-center justify-center">
                        <span className="text-[8px] font-display font-bold text-text-inverse">V</span>
                      </div>
                    </div>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <LightBeamButton size="sm">Download PDF</LightBeamButton>
                  </div>
                </div>

                {/* Info */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-body text-text-primary font-medium">{cert.course}</p>
                    <p className="text-xs text-text-muted">{cert.instructor} · {cert.date}</p>
                  </div>
                  <div className="flex gap-2">
                    <button className="w-8 h-8 rounded-full border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-text-muted hover:text-accent hover:border-accent transition-colors text-xs" title="Share on LinkedIn">
                      in
                    </button>
                    <button className="w-8 h-8 rounded-full border border-[rgba(255,255,255,0.1)] flex items-center justify-center text-text-muted hover:text-accent hover:border-accent transition-colors text-xs" title="Verify">
                      ✓
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
