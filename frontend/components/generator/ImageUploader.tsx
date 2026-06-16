/**
 * AWWTIST — Image Uploader Component
 * Drag and drop zone with client-side resize and WebP conversion.
 */

import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, Image as ImageIcon, AlertCircle } from "lucide-react";
import { MAX_IMAGE_SIZE_BYTES, MAX_IMAGE_DIMENSION } from "@/lib/constants";

interface ImageUploaderProps {
  onImageSelected: (base64: string, objectUrl: string) => void;
  onClear: () => void;
  disabled?: boolean;
}

export default function ImageUploader({
  onImageSelected,
  onClear,
  disabled = false,
}: ImageUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const processImage = (file: File) => {
    setError(null);

    if (file.size > MAX_IMAGE_SIZE_BYTES) {
      setError(`File is too large. Max size is 5MB.`);
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    // Create an image element to draw onto canvas for resizing/WebP conversion
    const img = new window.Image();
    img.onload = () => {
      let width = img.width;
      let height = img.height;

      // Scale down if larger than MAX_IMAGE_DIMENSION
      if (width > MAX_IMAGE_DIMENSION || height > MAX_IMAGE_DIMENSION) {
        if (width > height) {
          height = Math.round((height * MAX_IMAGE_DIMENSION) / width);
          width = MAX_IMAGE_DIMENSION;
        } else {
          width = Math.round((width * MAX_IMAGE_DIMENSION) / height);
          height = MAX_IMAGE_DIMENSION;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        setError("Failed to process image.");
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);

      // Convert to WebP, quality 0.85
      const base64 = canvas.toDataURL("image/webp", 0.85);
      onImageSelected(base64, objectUrl);
    };
    img.onerror = () => {
      setError("Invalid image file.");
    };
    img.src = objectUrl;
  };

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles && acceptedFiles.length > 0) {
        processImage(acceptedFiles[0]);
      }
    },
    [onImageSelected]
  );

  const { getRootProps, getInputProps, isDragActive, isDragReject } =
    useDropzone({
      onDrop,
      accept: {
        "image/jpeg": [],
        "image/png": [],
        "image/webp": [],
      },
      maxFiles: 1,
      disabled: disabled || preview !== null,
    });

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (preview) {
      URL.revokeObjectURL(preview);
    }
    setPreview(null);
    setError(null);
    onClear();
  };

  if (preview) {
    return (
      <div className="relative rounded-xl border border-[var(--color-border)] overflow-hidden group bg-[var(--color-bg-surface)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={preview}
          alt="Upload preview"
          className="w-full h-auto max-h-[300px] object-contain bg-black/40"
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <button
            onClick={handleClear}
            className="flex items-center gap-2 px-4 py-2 bg-black/60 hover:bg-red-500/80 text-white rounded-lg backdrop-blur-sm transition-colors"
          >
            <X className="w-4 h-4" />
            Remove Image
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={`relative rounded-xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center p-8 sm:p-12 min-h-[240px] ${
        disabled
          ? "opacity-50 cursor-not-allowed border-[var(--color-border)] bg-[var(--color-bg-surface)]"
          : isDragActive
          ? "border-[var(--color-accent)] bg-[var(--color-accent)]/5 cursor-pointer"
          : isDragReject || error
          ? "border-[var(--color-error)] bg-[var(--color-error)]/5 cursor-pointer"
          : "border-[var(--color-border)] hover:border-[var(--color-accent)]/50 bg-[var(--color-bg-surface)] cursor-pointer group"
      }`}
    >
      <input {...getInputProps()} />

      <div
        className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-colors duration-300 ${
          isDragActive
            ? "bg-[var(--color-accent)] text-white shadow-[var(--shadow-glow)]"
            : isDragReject || error
            ? "bg-[var(--color-error)]/20 text-[var(--color-error)]"
            : "bg-[var(--color-bg-elevated)] text-[var(--color-text-muted)] group-hover:bg-[var(--color-accent-soft)] group-hover:text-[var(--color-accent-glow)]"
        }`}
      >
        {isDragReject || error ? (
          <AlertCircle className="w-8 h-8" />
        ) : isDragActive ? (
          <ImageIcon className="w-8 h-8" />
        ) : (
          <Upload className="w-7 h-7" />
        )}
      </div>

      <div className="text-center">
        <p
          className={`font-display font-semibold text-lg ${
            isDragReject || error
              ? "text-[var(--color-error)]"
              : isDragActive
              ? "text-[var(--color-accent-glow)]"
              : "text-[var(--color-text-primary)]"
          }`}
        >
          {error
            ? "Upload Failed"
            : isDragReject
            ? "File type not supported"
            : isDragActive
            ? "Drop image to upload"
            : "Drop your image here"}
        </p>

        {!error && !isDragReject && (
          <p className="text-sm text-[var(--color-text-muted)] mt-1.5 font-body">
            or click to browse · PNG, JPG, WebP · Max 5MB
          </p>
        )}

        {error && (
          <p className="text-sm text-[var(--color-error)] mt-1.5 font-body">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
