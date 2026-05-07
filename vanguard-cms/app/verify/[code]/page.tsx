import GlassCard from "@/components/ui/GlassCard";

export default function VerifyPage() {
  // In production this would fetch from Supabase using the verification code
  const cert = {
    studentName: "Riya Sharma",
    courseName: "System Design Masterclass",
    instructorName: "Alex Rivera",
    issuedDate: "April 15, 2026",
    tenantName: "Vanguard Academy",
    code: "VG-SD-A3X9K2",
    grade: "A (95%)",
  };

  return (
    <div className="min-h-screen bg-base flex items-center justify-center p-6">
      <div className="max-w-lg w-full">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-sm bg-accent flex items-center justify-center">
            <span className="font-display font-bold text-text-inverse text-sm">V</span>
          </div>
          <span className="font-display font-bold text-text-primary">VANGUARD</span>
          <span className="text-text-muted text-xs font-mono">CMS</span>
        </div>

        <GlassCard hover={false} padding="lg">
          {/* Verified badge */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 rounded-full bg-success/10 border-2 border-success flex items-center justify-center mx-auto mb-3">
              <span className="text-success text-2xl">✓</span>
            </div>
            <h1 className="text-xl font-display font-bold text-success">Certificate Verified</h1>
            <p className="text-xs text-text-muted font-body mt-1">This certificate is authentic and valid.</p>
          </div>

          <div className="border-t border-[rgba(255,255,255,0.07)] pt-6 space-y-4">
            {[
              { label: "Student", value: cert.studentName },
              { label: "Course", value: cert.courseName },
              { label: "Instructor", value: cert.instructorName },
              { label: "Institution", value: cert.tenantName },
              { label: "Grade", value: cert.grade },
              { label: "Issued", value: cert.issuedDate },
              { label: "Verification Code", value: cert.code },
            ].map((row) => (
              <div key={row.label} className="flex justify-between items-center">
                <span className="text-xs text-text-muted font-body">{row.label}</span>
                <span className="text-sm text-text-primary font-body font-medium">{row.value}</span>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-[rgba(255,255,255,0.07)] text-center">
            <p className="text-[10px] text-text-muted font-mono">
              Verified at {new Date().toISOString().slice(0, 10)} · vanguard.app/verify/{cert.code}
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
