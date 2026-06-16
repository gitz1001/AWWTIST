/**
 * AWWTIST — Spinner Component
 * Animated loading spinner with optional label.
 */

import React from "react";

interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  label?: string;
  className?: string;
}

export default function Spinner({
  size = "md",
  label,
  className = "",
}: SpinnerProps) {
  const sizes = {
    sm: "h-5 w-5",
    md: "h-8 w-8",
    lg: "h-12 w-12",
  };

  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${className}`}
      role="status"
      aria-label={label || "Loading"}
    >
      <div className="relative">
        {/* Outer ring */}
        <div
          className={`${sizes[size]} rounded-full border-2 border-[var(--color-bg-elevated)] animate-spin`}
          style={{
            borderTopColor: "var(--color-accent)",
          }}
        />
        {/* Inner glow */}
        <div
          className={`absolute inset-0 ${sizes[size]} rounded-full animate-pulse`}
          style={{
            boxShadow: "0 0 15px rgba(124, 58, 237, 0.3)",
          }}
        />
      </div>
      {label && (
        <span className="text-sm text-[var(--color-text-secondary)] font-body animate-pulse">
          {label}
        </span>
      )}
    </div>
  );
}
