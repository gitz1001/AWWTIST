/**
 * AWWTIST — TypeScript Type Definitions
 * All shared types and interfaces for the application.
 */

export type StyleId =
  | "anime"
  | "pixel"
  | "3d_render"
  | "cartoon"
  | "mono"
  | "neon"
  | "pastel";

export interface ArtStyle {
  id: StyleId;
  label: string;
  description: string;
  previewUrl: string;
  icon: string;
  category: "style" | "color";
}

export interface GenerateRequest {
  image_base64: string;
  style_id: StyleId;
  strength?: number; // 0.0 – 1.0, default 0.75
  seed?: number;
}

export interface GenerateResponse {
  result_url: string;
  style_id: string;
  seed_used: number;
  model_used: string;
  generation_time_ms: number;
}

export interface GenerationResult extends GenerateResponse {
  originalPreview: string; // local object URL of uploaded image
  timestamp: number;
}

export type GeneratorStatus =
  | "idle"
  | "uploading"
  | "generating"
  | "done"
  | "error";
