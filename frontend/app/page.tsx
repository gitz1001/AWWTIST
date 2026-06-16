"use client";

import React, { useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Sparkles, Upload, Palette, Download, Zap } from "lucide-react";

import ImageUploader from "@/components/generator/ImageUploader";
import StyleSelector from "@/components/generator/StyleSelector";
import GenerateButton from "@/components/generator/GenerateButton";
import ResultViewer from "@/components/generator/ResultViewer";
import GalleryStrip from "@/components/generator/GalleryStrip";

import {
  StyleId,
  GeneratorStatus,
  GenerationResult,
} from "@/lib/types";
import { ART_STYLES, GALLERY_MAX_ITEMS } from "@/lib/constants";

export default function Home() {
  // ─── State ──────────────────────────────────────────────────────────
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [imageObjectUrl, setImageObjectUrl] = useState<string | null>(null);
  const [selectedStyleId, setSelectedStyleId] = useState<StyleId | null>(null);
  
  const [status, setStatus] = useState<GeneratorStatus>("idle");
  const [currentResult, setCurrentResult] = useState<GenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  const [history, setHistory] = useState<GenerationResult[]>([]);

  // ─── Handlers ───────────────────────────────────────────────────────
  const handleImageSelected = (base64: string, objectUrl: string) => {
    setImageBase64(base64);
    setImageObjectUrl(objectUrl);
    // Reset generation state on new image upload
    if (status !== "idle") {
      setStatus("idle");
      setCurrentResult(null);
      setError(null);
    }
  };

  const handleClearImage = () => {
    setImageBase64(null);
    setImageObjectUrl(null);
    setStatus("idle");
    setCurrentResult(null);
    setError(null);
  };

  const handleSelectStyle = (id: StyleId) => {
    setSelectedStyleId(id);
  };

  const handleGenerate = async () => {
    if (!imageBase64 || !selectedStyleId) return;

    setStatus("uploading");
    setError(null);

    try {
      setStatus("generating");
      
      const { generateArt } = await import("@/lib/api");
      const result = await generateArt({
        image: imageBase64,
        style_id: selectedStyleId,
      });

      if (result.status === "error") {
        throw new Error(result.error || "Generation failed");
      }

      // Merge frontend specific data
      const finalResult: GenerationResult = {
        result_url: result.result_url!,
        style_id: selectedStyleId,
        seed_used: result.seed_used || 0,
        model_used: result.model_used || "unknown",
        generation_time_ms: result.generation_time_ms || 0,
        originalPreview: imageObjectUrl!,
        timestamp: Date.now(),
      };

      setCurrentResult(finalResult);
      setStatus("done");
      
      // Add to history
      setHistory((prev) => {
        const newHistory = [finalResult, ...prev];
        return newHistory.slice(0, GALLERY_MAX_ITEMS);
      });

    } catch (err: any) {
      console.error("Generation error:", err);
      setError(err.response?.data?.message || err.message || "Failed to connect to the generator service. Please try again.");
      setStatus("error");
    }
  };

  const handleRegenerate = () => {
    handleGenerate();
  };

  const handleSelectHistory = (result: GenerationResult) => {
    setCurrentResult(result);
    setSelectedStyleId(result.style_id);
    setStatus("done");
    setError(null);
  };

  // ─── Render ─────────────────────────────────────────────────────────
  const isGenerating = status === "uploading" || status === "generating";
  const canGenerate = !!imageBase64 && !!selectedStyleId && !isGenerating;

  return (
    <>
      <Header />

      <main className="flex-1 relative z-10">
        {/* ── Hero Section ── */}
        <section className="relative overflow-hidden">
          {/* Background gradient orbs */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--color-accent)]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-20 right-1/4 w-72 h-72 bg-[var(--color-teal)]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 sm:pt-24 sm:pb-16">
            <div className="text-center max-w-3xl mx-auto animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[var(--color-accent-soft)]/50 border border-[var(--color-accent)]/20 mb-6">
                <Sparkles className="w-3.5 h-3.5 text-[var(--color-accent-glow)]" />
                <span className="text-xs font-body font-medium text-[var(--color-accent-glow)] tracking-wide uppercase">
                  AI-Powered Art Generator
                </span>
              </div>

              <h1
                className="font-display font-bold tracking-tight text-[var(--color-text-primary)] leading-[1.1]"
                style={{ fontSize: "var(--text-hero)" }}
              >
                Turn your photo into{" "}
                <span className="gradient-text">AI art</span>
              </h1>

              <p className="mt-6 text-lg sm:text-xl text-[var(--color-text-secondary)] font-body max-w-2xl mx-auto leading-relaxed">
                7 stunning styles. Real generative AI. Download free.
                <br className="hidden sm:block" />
                Anime, pixel art, 3D render, cartoon, cyberpunk, pastel &
                monochrome.
              </p>

              <div className="flex flex-wrap justify-center gap-3 mt-8">
                {[
                  { icon: Upload, label: "Upload & Transform" },
                  { icon: Palette, label: "7 Art Styles" },
                  { icon: Zap, label: "AI-Powered" },
                  { icon: Download, label: "Free Download" },
                ].map((feature) => (
                  <div
                    key={feature.label}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--color-bg-surface)] border border-[var(--color-border)] text-sm text-[var(--color-text-secondary)] font-body"
                  >
                    <feature.icon className="w-4 h-4 text-[var(--color-teal)]" />
                    {feature.label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Generator Section (Two-Panel) ── */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            
            {/* ── Left Panel ── */}
            <div className="flex flex-col gap-6">
              <ImageUploader 
                onImageSelected={handleImageSelected}
                onClear={handleClearImage}
                disabled={isGenerating}
              />

              <StyleSelector 
                selectedStyleId={selectedStyleId}
                onSelectStyle={handleSelectStyle}
                disabled={isGenerating}
              />

              <GenerateButton 
                onClick={handleGenerate}
                disabled={!canGenerate}
                loading={isGenerating}
              />
            </div>

            {/* ── Right Panel ── */}
            <div className="flex flex-col gap-6">
              <ResultViewer 
                status={status}
                result={currentResult}
                error={error}
                onRegenerate={handleRegenerate}
              />
            </div>

          </div>

          <GalleryStrip 
            history={history}
            onSelect={handleSelectHistory}
          />
          
        </section>
      </main>

      <Footer />
    </>
  );
}
