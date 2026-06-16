/**
 * AWWTIST — Result Viewer Component
 * Shows placeholder or before/after slider with download/regenerate actions.
 */

import React from "react";
import {
  Sparkles,
  Download,
  RefreshCw,
  Share2,
  AlertCircle,
} from "lucide-react";
import Button from "@/components/ui/Button";
import { GenerationResult, GeneratorStatus } from "@/lib/types";
// Import ReactCompareSlider in Phase 5, using standard img for now

interface ResultViewerProps {
  status: GeneratorStatus;
  result: GenerationResult | null;
  error?: string | null;
  onRegenerate: () => void;
}

export default function ResultViewer({
  status,
  result,
  error,
  onRegenerate,
}: ResultViewerProps) {
  // Empty State
  if (status === "idle" && !result) {
    return (
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] h-full min-h-[400px] lg:min-h-[500px] flex flex-col items-center justify-center gap-4 p-8">
        <div className="w-20 h-20 rounded-2xl bg-[var(--color-bg-elevated)] flex items-center justify-center animate-float">
          <Sparkles className="w-9 h-9 text-[var(--color-text-muted)]" />
        </div>
        <div className="text-center">
          <p className="font-display font-semibold text-[var(--color-text-secondary)]">
            Your AI art will appear here
          </p>
          <p className="text-sm text-[var(--color-text-muted)] mt-1 font-body">
            Upload a photo and select a style to get started
          </p>
        </div>
      </div>
    );
  }

  // Error State
  if (status === "error" || error) {
    return (
      <div className="rounded-xl border border-[var(--color-error)]/30 bg-[var(--color-bg-surface)] h-full min-h-[400px] lg:min-h-[500px] flex flex-col items-center justify-center gap-4 p-8">
        <div className="w-20 h-20 rounded-2xl bg-[var(--color-error)]/10 flex items-center justify-center">
          <AlertCircle className="w-9 h-9 text-[var(--color-error)]" />
        </div>
        <div className="text-center max-w-sm">
          <p className="font-display font-semibold text-[var(--color-error)]">
            Generation Failed
          </p>
          <p className="text-sm text-[var(--color-text-muted)] mt-1 font-body">
            {error || "An unexpected error occurred during generation."}
          </p>
        </div>
        <Button variant="secondary" onClick={onRegenerate} className="mt-2">
          Try Again
        </Button>
      </div>
    );
  }

  // Loading State
  if (status === "generating" || status === "uploading") {
    return (
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] h-full min-h-[400px] lg:min-h-[500px] flex flex-col items-center justify-center gap-6 p-8 relative overflow-hidden">
        {/* Shimmer background */}
        <div className="absolute inset-0 opacity-10 animate-shimmer" />

        <div className="relative">
          <div className="w-24 h-24 rounded-full border-4 border-[var(--color-bg-elevated)] animate-spin" style={{ borderTopColor: "var(--color-accent)" }} />
          <div className="absolute inset-0 rounded-full animate-pulse" style={{ boxShadow: "0 0 30px rgba(124, 58, 237, 0.4)" }} />
        </div>

        <div className="text-center relative z-10">
          <p className="font-display font-semibold text-[var(--color-accent-glow)] text-lg animate-pulse">
            {status === "uploading" ? "Preparing image..." : "Generating AI Art..."}
          </p>
          <p className="text-sm text-[var(--color-text-muted)] mt-2 font-mono">
            {status === "generating" && "Estimated time: ~10-30 seconds"}
          </p>
        </div>
      </div>
    );
  }

  // Result State
  if (result) {
    return (
      <div className="flex flex-col gap-6 h-full">
        {/* Main Image */}
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] relative overflow-hidden group">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={result.result_url}
            alt={`Generated ${result.style_id} art`}
            className="w-full h-auto object-contain max-h-[600px] bg-black/40"
          />

          {/* Action Overlay */}
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-sm">
            <Button
              onClick={() => {
                const a = document.createElement("a");
                a.href = result.result_url;
                a.download = `awwtist-${result.style_id}-${result.seed_used}.png`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
              }}
            >
              <Download className="w-4 h-4" />
              Download
            </Button>
            <Button variant="secondary" onClick={onRegenerate}>
              <RefreshCw className="w-4 h-4" />
              Regenerate
            </Button>
          </div>
        </div>

        {/* Metadata Bar */}
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-surface)] p-4 flex-shrink-0">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xs text-[var(--color-text-muted)] font-mono uppercase tracking-wider">
                Seed
              </p>
              <p className="text-sm font-mono text-[var(--color-text-secondary)] mt-1">
                #{result.seed_used}
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-text-muted)] font-mono uppercase tracking-wider">
                Style
              </p>
              <p className="text-sm font-mono text-[var(--color-text-secondary)] mt-1 capitalize">
                {result.style_id.replace("_", " ")}
              </p>
            </div>
            <div>
              <p className="text-xs text-[var(--color-text-muted)] font-mono uppercase tracking-wider">
                Time
              </p>
              <p className="text-sm font-mono text-[var(--color-text-secondary)] mt-1">
                {(result.generation_time_ms / 1000).toFixed(1)}s
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
