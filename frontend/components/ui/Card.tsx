/**
 * AWWTIST — Card Component
 * Glass-morphism card with optional glow border and hover effects.
 */

import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  selected?: boolean;
  onClick?: () => void;
}

export default function Card({
  children,
  className = "",
  hover = false,
  selected = false,
  onClick,
}: CardProps) {
  const baseStyles =
    "relative rounded-xl border bg-[var(--color-bg-surface)] overflow-hidden transition-all duration-300";

  const borderStyles = selected
    ? "border-[var(--color-accent)] shadow-[var(--shadow-glow)]"
    : "border-[var(--color-border)]";

  const hoverStyles = hover
    ? "hover:border-[var(--color-accent)]/50 hover:shadow-[var(--shadow-glow)] hover:scale-[1.03] cursor-pointer"
    : "";

  const clickable = onClick ? "cursor-pointer" : "";

  return (
    <div
      className={`${baseStyles} ${borderStyles} ${hoverStyles} ${clickable} ${className}`}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {/* Selected glow overlay */}
      {selected && (
        <div className="absolute inset-0 bg-[var(--color-accent)]/5 pointer-events-none" />
      )}
      {children}
    </div>
  );
}
