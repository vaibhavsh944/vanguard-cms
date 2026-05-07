"use client";

import React, { useEffect, useState, useCallback } from "react";

interface Toast {
  id: string;
  type: "success" | "error" | "warning" | "info";
  message: string;
  duration?: number;
}

let addToastFn: ((toast: Omit<Toast, "id">) => void) | null = null;

export function showToast(toast: Omit<Toast, "id">) {
  addToastFn?.(toast);
}

export default function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = useCallback((toast: Omit<Toast, "id">) => {
    const id = Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, toast.duration || 4000);
  }, []);

  useEffect(() => {
    addToastFn = addToast;
    return () => { addToastFn = null; };
  }, [addToast]);

  const iconMap = {
    success: "✓",
    error: "✕",
    warning: "⚠",
    info: "ℹ",
  };
  const colorMap = {
    success: "border-success bg-[rgba(74,222,128,0.1)]",
    error: "border-error bg-[rgba(248,113,113,0.1)]",
    warning: "border-warning bg-[rgba(251,191,36,0.1)]",
    info: "border-info bg-[rgba(96,165,250,0.1)]",
  };

  return (
    <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-3 pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto flex items-center gap-3 px-5 py-3 rounded-md border
            backdrop-blur-xl animate-slide-in shadow-2xl min-w-[300px]
            ${colorMap[toast.type]}`}
          role="alert"
        >
          <span className="text-lg">{iconMap[toast.type]}</span>
          <p className="text-sm font-body text-text-primary">{toast.message}</p>
          <button
            onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
            className="ml-auto text-text-muted hover:text-text-primary text-lg"
            aria-label="Dismiss"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
