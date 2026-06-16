/**
 * AWWTIST — Style Selector Component
 * Grid of style cards with animated previews.
 */

import React from "react";
import { ART_STYLES } from "@/lib/constants";
import { StyleId } from "@/lib/types";

interface StyleSelectorProps {
  selectedStyleId: StyleId | null;
  onSelectStyle: (id: StyleId) => void;
  disabled?: boolean;
}

export default function StyleSelector({
  selectedStyleId,
  onSelectStyle,
  disabled = false,
}: StyleSelectorProps) {
  const artStyles = ART_STYLES.filter((s) => s.category === "style");
  const colorStyles = ART_STYLES.filter((s) => s.category === "color");

  const renderStyleCard = (style: typeof ART_STYLES[0]) => {
    const isSelected = selectedStyleId === style.id;

    return (
      <div
        key={style.id}
        onClick={() => !disabled && onSelectStyle(style.id)}
        className={`group relative rounded-xl border bg-[var(--color-bg-surface)] p-2.5 flex flex-col items-center gap-2 transition-all duration-300 ${
          disabled
            ? "opacity-50 cursor-not-allowed border-[var(--color-border)]"
            : isSelected
            ? "border-[var(--color-accent)] shadow-[var(--shadow-glow)] bg-[var(--color-accent)]/5 cursor-pointer"
            : "border-[var(--color-border)] hover:border-[var(--color-accent)]/50 hover:shadow-[var(--shadow-glow)] hover:scale-[1.03] cursor-pointer"
        }`}
      >
        {/* Selected glow overlay */}
        {isSelected && (
          <div className="absolute inset-0 bg-[var(--color-accent)]/5 pointer-events-none rounded-xl" />
        )}

        <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-[var(--color-bg-elevated)] relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={style.previewUrl}
            alt={`${style.label} preview`}
            className={`w-full h-full object-cover transition-transform duration-500 ${
              !disabled && !isSelected && "group-hover:scale-110"
            }`}
          />
          <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-sm border border-white/10 shadow-sm">
            {style.icon}
          </div>
        </div>

        <div className="text-center w-full pb-1">
          <span
            className={`text-sm font-display font-medium ${
              isSelected
                ? "text-[var(--color-accent-glow)]"
                : "text-[var(--color-text-primary)]"
            }`}
          >
            {style.label}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className={disabled ? "opacity-70 pointer-events-none" : ""}>
      <div className="mb-4">
        <h2
          className="font-display font-semibold text-[var(--color-text-primary)] mb-1"
          style={{ fontSize: "var(--text-h3)" }}
        >
          Choose a Style
        </h2>
        <p className="text-sm text-[var(--color-text-muted)] font-body">
          Select an art style to transform your image
        </p>
      </div>

      <div className="mb-3">
        <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-text-muted)]">
          Art Styles
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
        {artStyles.map(renderStyleCard)}
      </div>

      <div className="mb-3">
        <span className="text-xs font-mono uppercase tracking-wider text-[var(--color-text-muted)]">
          Color Transforms
        </span>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-3 gap-3">
        {colorStyles.map(renderStyleCard)}
      </div>
    </div>
  );
}
