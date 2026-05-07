"use client";

import React, { useEffect, useRef } from "react";

interface FaultyTerminalProps {
  tint?: string;
  brightness?: number;
  className?: string;
  children?: React.ReactNode;
}

export default function FaultyTerminal({
  tint = "#c4ff00",
  brightness = 0.15,
  className = "",
  children,
}: FaultyTerminalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const hexToRgb = (hex: string) => {
      const r = parseInt(hex.slice(1, 3), 16);
      const g = parseInt(hex.slice(3, 5), 16);
      const b = parseInt(hex.slice(5, 7), 16);
      return { r, g, b };
    };

    const tintRgb = hexToRgb(tint);
    let time = 0;

    const render = () => {
      time += 0.016;
      const { width: w, height: h } = canvas;
      if (w === 0 || h === 0) { rafRef.current = requestAnimationFrame(render); return; }

      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, w, h);

      // CRT radial vignette
      const grad = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * 0.7);
      grad.addColorStop(0, `rgba(${tintRgb.r},${tintRgb.g},${tintRgb.b},${brightness * 0.6})`);
      grad.addColorStop(0.5, `rgba(${tintRgb.r},${tintRgb.g},${tintRgb.b},${brightness * 0.2})`);
      grad.addColorStop(1, "rgba(0,0,0,0.8)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Scanlines
      ctx.fillStyle = `rgba(${tintRgb.r},${tintRgb.g},${tintRgb.b},0.03)`;
      for (let y = 0; y < h; y += 4) {
        ctx.fillRect(0, y, w, 2);
      }

      // Glitch bands (intermittent)
      if (Math.random() < 0.05) {
        const glitchY = Math.random() * h;
        const glitchH = 2 + Math.random() * 20;
        const shift = (Math.random() - 0.5) * 40;
        ctx.drawImage(canvas, 0, glitchY, w, glitchH, shift, glitchY, w, glitchH);
      }

      // Moving scanline beam
      const beamY = ((time * 60) % (h * 2)) - h;
      const beamGrad = ctx.createLinearGradient(0, beamY, 0, beamY + 100);
      beamGrad.addColorStop(0, "transparent");
      beamGrad.addColorStop(0.5, `rgba(${tintRgb.r},${tintRgb.g},${tintRgb.b},0.05)`);
      beamGrad.addColorStop(1, "transparent");
      ctx.fillStyle = beamGrad;
      ctx.fillRect(0, beamY, w, 100);

      // Noise dots
      const imageData = ctx.getImageData(0, 0, w, h);
      const data = imageData.data;
      for (let i = 0; i < data.length; i += 40) {
        const noise = (Math.random() - 0.5) * 12;
        data[i] += noise;
        data[i + 1] += noise;
        data[i + 2] += noise;
      }
      ctx.putImageData(imageData, 0, 0);

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [tint, brightness]);

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
