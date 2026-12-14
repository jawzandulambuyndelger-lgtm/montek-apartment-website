"use client";

import React from "react";
import Image from "next/image";
import type { AssetSlot } from "@/data/assets";
import { useLanguage } from "@/context/LanguageContext";

interface ImagePlaceholderProps {
  asset: AssetSlot;
  variant?: "dark" | "light" | "architectural";
  className?: string;
  priority?: boolean;
  showCaption?: boolean;
}

export function ImagePlaceholder({
  asset,
  variant = "architectural",
  className = "",
  priority = false,
  showCaption = true,
}: ImagePlaceholderProps) {
  const { language, t } = useLanguage();

  if (asset.src) {
    return (
      <div
        className={`relative overflow-hidden bg-charcoal ${className}`}
        style={{ aspectRatio: asset.aspectRatio }}
      >
        <Image
          src={asset.src}
          alt={asset.alt[language]}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
    );
  }

  const isDark = variant === "dark" || variant === "architectural";
  const bgClass = isDark
    ? "bg-charcoal text-soft-white"
    : "bg-beige/40 text-charcoal";
  const borderClass = isDark ? "border-soft-white/10" : "border-charcoal/10";
  const lineStroke = isDark ? "rgba(182, 155, 114, 0.24)" : "rgba(25, 26, 24, 0.16)";
  const gridStroke = isDark ? "rgba(245, 243, 238, 0.05)" : "rgba(25, 26, 24, 0.06)";

  return (
    <div
      role="img"
      aria-label={asset.alt[language]}
      className={`relative overflow-hidden border ${borderClass} ${bgClass} select-none ${className}`}
      style={{ aspectRatio: asset.aspectRatio }}
    >
      {/* Subtle architectural elevation wireframe */}
      <svg
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-105"
        aria-hidden="true"
      >
        {/* Fine architectural grid */}
        <defs>
          <pattern
            id={`grid-${asset.id}`}
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke={gridStroke}
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="800" height="600" fill={`url(#grid-${asset.id})`} />

        {/* Abstract 16-floor residential tower elevation */}
        <g stroke={lineStroke} strokeWidth="1" fill="none">
          <rect x="250" y="95" width="300" height="430" />
          <rect x="275" y="120" width="250" height="380" />
          <line x1="250" y1="450" x2="550" y2="450" />
          <line x1="250" y1="485" x2="550" y2="485" />
          {/* Floor rhythm lines */}
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="275"
              y1={148 + i * 25}
              x2="525"
              y2={148 + i * 25}
              strokeOpacity="0.65"
            />
          ))}
          {/* Vertical structural mullions */}
          <line x1="337" y1="120" x2="337" y2="450" />
          <line x1="400" y1="95" x2="400" y2="525" strokeOpacity="0.9" />
          <line x1="463" y1="120" x2="463" y2="450" />
          {/* Ground datum line */}
          <line x1="120" y1="525" x2="680" y2="525" />
        </g>

        {/* Subtle corner registration marks */}
        <g stroke="#B69B72" strokeWidth="1.2" strokeOpacity="0.55">
          <path d="M 36 56 L 36 36 L 56 36" fill="none" />
          <path d="M 744 36 L 764 36 L 764 56" fill="none" />
          <path d="M 36 544 L 36 564 L 56 564" fill="none" />
          <path d="M 744 564 L 764 564 L 764 544" fill="none" />
        </g>
      </svg>

      {/* Top-left code badge */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-10 flex items-center gap-2">
        <span className="h-1.5 w-1.5 bg-gold" aria-hidden="true" />
        <span className="font-heading text-[10px] tracking-[0.26em] uppercase text-gold">
          {asset.code}
        </span>
      </div>

      {/* Bottom caption */}
      {showCaption && (
        <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-charcoal/90 via-charcoal/50 to-transparent p-4 sm:p-6">
          <p className="font-heading text-xs tracking-[0.16em] uppercase text-soft-white">
            {asset.caption[language]}
          </p>
          <p className="mt-1 text-[11px] tracking-[0.06em] text-beige/80">
            {t.placeholders.officialAssetPending}
          </p>
        </div>
      )}
    </div>
  );
}
