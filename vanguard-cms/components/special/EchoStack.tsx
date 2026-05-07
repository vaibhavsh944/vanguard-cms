import React from "react";

interface EchoStackProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "span";
}

export default function EchoStack({ text, className = "", as: Tag = "h2" }: EchoStackProps) {
  return (
    <Tag className={`echo-stack font-display font-bold uppercase tracking-tight ${className}`}>
      <span className="echo-4" aria-hidden="true">{text}</span>
      <span className="echo-3" aria-hidden="true">{text}</span>
      <span className="echo-2" aria-hidden="true">{text}</span>
      <span className="echo-1" aria-hidden="true">{text}</span>
      <span className="echo-fg">{text}</span>
    </Tag>
  );
}
