/**
 * AWWTIST — Constants & Style Definitions
 * Central configuration for all art styles and API URLs.
 */

import { ArtStyle } from "./types";

// ─── API Configuration ───────────────────────────────────────────
export const API_URL = "/api/generate";

// ─── Art Styles ──────────────────────────────────────────────────
export const ART_STYLES: ArtStyle[] = [
  // ── Art Styles (Full Transformation) ──
  {
    id: "anime",
    label: "Anime",
    description: "Studio Ghibli-inspired cel-shaded anime artwork",
    previewUrl: "/style-previews/anime.jpg",
    icon: "🎌",
    category: "style",
  },
  {
    id: "pixel",
    label: "Pixel Art",
    description: "16-bit retro game sprite style",
    previewUrl: "/style-previews/pixel.jpg",
    icon: "👾",
    category: "style",
  },
  {
    id: "3d_render",
    label: "3D Render",
    description: "Octane render with volumetric lighting",
    previewUrl: "/style-previews/3d_render.jpg",
    icon: "🧊",
    category: "style",
  },
  {
    id: "cartoon",
    label: "Cartoon",
    description: "Comic book style with bold outlines",
    previewUrl: "/style-previews/cartoon.jpg",
    icon: "💥",
    category: "style",
  },

  // ── Color Transform Styles ──
  {
    id: "mono",
    label: "Monochrome",
    description: "High contrast black & white ink drawing",
    previewUrl: "/style-previews/mono.jpg",
    icon: "⚫",
    category: "color",
  },
  {
    id: "neon",
    label: "Neon / Cyberpunk",
    description: "Blade Runner-inspired neon glow",
    previewUrl: "/style-previews/neon.jpg",
    icon: "💜",
    category: "color",
  },
  {
    id: "pastel",
    label: "Pastel",
    description: "Soft watercolor with dreamy tones",
    previewUrl: "/style-previews/pastel.jpg",
    icon: "🌸",
    category: "color",
  },
];

// ─── Image Constraints ───────────────────────────────────────────
export const MAX_IMAGE_SIZE_MB = 5;
export const MAX_IMAGE_SIZE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024;
export const MAX_IMAGE_DIMENSION = 1024;

// ─── Generation Defaults ─────────────────────────────────────────
export const DEFAULT_STRENGTH = 0.75;
export const GALLERY_MAX_ITEMS = 5;
