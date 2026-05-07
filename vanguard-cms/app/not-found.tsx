import Link from "next/link";
import LightBeamButton from "@/components/ui/LightBeamButton";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-base flex items-center justify-center relative overflow-hidden">
      {/* CRT scanline effect */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(196,255,0,0.02)_2px,rgba(196,255,0,0.02)_4px)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(196,255,0,0.06)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 text-center px-6">
        <h1 className="font-display font-bold text-[12rem] leading-none text-accent/20 select-none">
          404
        </h1>
        <h2 className="font-display font-bold text-2xl text-text-primary -mt-8 mb-3">
          Signal Lost
        </h2>
        <p className="text-text-secondary font-body max-w-md mx-auto mb-8">
          The page you&apos;re looking for has been moved, deleted, or never existed.
          Try navigating back to familiar territory.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/">
            <LightBeamButton size="md">← Back Home</LightBeamButton>
          </Link>
          <Link href="/dashboard">
            <LightBeamButton size="md" variant="ghost">Dashboard</LightBeamButton>
          </Link>
        </div>

        {/* Glitch text effect */}
        <p className="mt-12 text-xs font-mono text-text-muted tracking-[0.3em] uppercase">
          Error Code: PAGE_NOT_FOUND
        </p>
      </div>
    </div>
  );
}
