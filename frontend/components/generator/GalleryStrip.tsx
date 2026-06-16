/**
 * AWWTIST — Gallery Strip Component
 * Shows recent generated images.
 */

import React from "react";
import { GenerationResult } from "@/lib/types";
import { GALLERY_MAX_ITEMS } from "@/lib/constants";

interface GalleryStripProps {
  history: GenerationResult[];
  onSelect: (result: GenerationResult) => void;
}

export default function GalleryStrip({
  history,
  onSelect,
}: GalleryStripProps) {
  if (history.length === 0) return null;

  return (
    <div className="mt-8 animate-fade-in">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display font-semibold text-sm text-[var(--color-text-secondary)]">
          Recent Generations
        </h3>
        <span className="text-xs font-mono text-[var(--color-text-muted)]">
          {history.length} / {GALLERY_MAX_ITEMS}
        </span>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-thin">
        {history.map((item, index) => (
          <div
            key={item.timestamp || index}
            onClick={() => onSelect(item)}
            className="flex-shrink-0 w-24 h-24 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-surface)] overflow-hidden cursor-pointer hover:border-[var(--color-accent)]/50 hover:shadow-[var(--shadow-glow)] transition-all group"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.result_url}
              alt={`History ${index}`}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
