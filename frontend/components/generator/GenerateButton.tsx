/**
 * AWWTIST — Generate Button Component
 * Main CTA with specific disabled and loading states for generation.
 */

import React from "react";
import { Zap } from "lucide-react";
import Button from "@/components/ui/Button";

interface GenerateButtonProps {
  onClick: () => void;
  disabled: boolean;
  loading: boolean;
}

export default function GenerateButton({
  onClick,
  disabled,
  loading,
}: GenerateButtonProps) {
  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      loading={loading}
      glow={!disabled && !loading}
      className="w-full py-4 text-lg"
      size="lg"
    >
      {!loading && <Zap className="w-5 h-5" />}
      {loading ? "Generating..." : "Generate Art"}
    </Button>
  );
}
