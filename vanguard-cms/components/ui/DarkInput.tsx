import React from "react";

interface DarkInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  icon?: React.ReactNode;
}

export default function DarkInput({
  label,
  error,
  icon,
  className = "",
  id,
  ...props
}: DarkInputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="text-sm font-body text-text-secondary font-medium"
        >
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted">
            {icon}
          </span>
        )}
        <input
          id={inputId}
          className={`
            w-full bg-subtle border border-[rgba(255,255,255,0.07)] rounded-sm
            px-4 py-3 text-base text-text-primary font-body
            placeholder:text-text-muted
            focus:outline-none focus:border-accent focus:shadow-[0_0_0_3px_rgba(196,255,0,0.1)]
            transition-all duration-200
            disabled:opacity-50 disabled:cursor-not-allowed
            ${icon ? "pl-10" : ""}
            ${error ? "border-error focus:border-error focus:shadow-[0_0_0_3px_rgba(248,113,113,0.1)]" : ""}
            ${className}
          `}
          {...props}
        />
      </div>
      {error && (
        <span role="alert" aria-live="assertive" className="text-xs text-error font-body">
          {error}
        </span>
      )}
    </div>
  );
}
