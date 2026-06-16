/**
 * AWWTIST — Footer Component
 * Minimal footer with credits and tech attribution.
 */

import React from "react";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--color-border)] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Credits */}
          <p className="text-sm text-[var(--color-text-muted)] font-body flex items-center gap-1.5">
            Built with
            <Heart className="w-3.5 h-3.5 text-[var(--color-accent)] fill-[var(--color-accent)]" />
            by
            <span className="text-[var(--color-text-secondary)] font-medium">
              AE
            </span>
          </p>

          {/* Tech stack */}
          <p className="text-xs text-[var(--color-text-muted)] font-mono tracking-wide">
            Powered by Stable Diffusion · Hugging Face
          </p>
        </div>
      </div>
    </footer>
  );
}
