"use client";

import React from "react";
import type { ApartmentTypeId } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";

interface FloorPlanSchematicProps {
  typeId: ApartmentTypeId;
  className?: string;
}

/**
 * Clean, neutral architectural SVG schematic placeholders.
 * Clearly treated as temporary schematic diagrams until official floor plans are supplied.
 */
export function FloorPlanSchematic({
  typeId,
  className = "",
}: FloorPlanSchematicProps) {
  const { t } = useLanguage();
  const unit = t.apartments.units[typeId];

  return (
    <svg
      viewBox="0 0 560 400"
      className={`h-full w-full select-none ${className}`}
      role="img"
      aria-label={`${unit.name} — ${unit.area}, ${unit.rooms} (${t.placeholders.schematicPlaceholder})`}
    >
      {/* Background & fine architectural grid */}
      <defs>
        <pattern
          id={`fp-grid-${typeId}`}
          width="24"
          height="24"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="#D9D0C2"
            strokeWidth="0.6"
            strokeOpacity="0.55"
          />
        </pattern>
      </defs>
      <rect width="560" height="400" fill="#FFFFFF" />
      <rect width="560" height="400" fill={`url(#fp-grid-${typeId})`} />

      {/* Outer schematic frame */}
      <rect
        x="24"
        y="24"
        width="512"
        height="352"
        fill="none"
        stroke="#D9D0C2"
        strokeWidth="1"
      />

      {/* Neutral proportional schematic geometry per type */}
      {typeId === "type-a" && (
        <g stroke="#191A18" fill="none">
          <rect x="96" y="72" width="368" height="236" strokeWidth="2.5" />
          <line x1="270" y1="72" x2="270" y2="308" strokeWidth="1.5" />
          <line x1="96" y1="205" x2="270" y2="205" strokeWidth="1.5" />
          <line x1="360" y1="205" x2="464" y2="205" strokeWidth="1.5" />
          {/* Door arc indicators */}
          <path d="M 270 155 A 28 28 0 0 1 298 183" stroke="#B69B72" strokeWidth="1" />
          <path d="M 195 205 A 26 26 0 0 0 169 231" stroke="#B69B72" strokeWidth="1" />
          {/* Window glazing double lines */}
          <line x1="130" y1="72" x2="235" y2="72" stroke="#B69B72" strokeWidth="4" />
          <line x1="305" y1="72" x2="425" y2="72" stroke="#B69B72" strokeWidth="4" />
        </g>
      )}

      {typeId === "type-b" && (
        <g stroke="#191A18" fill="none">
          <rect x="84" y="68" width="392" height="244" strokeWidth="2.5" />
          <line x1="286" y1="68" x2="286" y2="312" strokeWidth="1.5" />
          <line x1="84" y1="196" x2="200" y2="196" strokeWidth="1.5" />
          <line x1="286" y1="210" x2="476" y2="210" strokeWidth="1.5" />
          <line x1="200" y1="196" x2="200" y2="312" strokeWidth="1.5" />
          <path d="M 286 142 A 28 28 0 0 1 314 170" stroke="#B69B72" strokeWidth="1" />
          <line x1="120" y1="68" x2="250" y2="68" stroke="#B69B72" strokeWidth="4" />
          <line x1="320" y1="68" x2="440" y2="68" stroke="#B69B72" strokeWidth="4" />
        </g>
      )}

      {typeId === "type-c" && (
        <g stroke="#191A18" fill="none">
          <rect x="74" y="64" width="412" height="252" strokeWidth="2.5" />
          <line x1="220" y1="64" x2="220" y2="316" strokeWidth="1.5" />
          <line x1="354" y1="64" x2="354" y2="316" strokeWidth="1.5" />
          <line x1="74" y1="196" x2="220" y2="196" strokeWidth="1.5" />
          <line x1="354" y1="202" x2="486" y2="202" strokeWidth="1.5" />
          <path d="M 220 140 A 26 26 0 0 1 246 166" stroke="#B69B72" strokeWidth="1" />
          <path d="M 354 140 A 26 26 0 0 0 328 166" stroke="#B69B72" strokeWidth="1" />
          <line x1="104" y1="64" x2="190" y2="64" stroke="#B69B72" strokeWidth="4" />
          <line x1="248" y1="64" x2="326" y2="64" stroke="#B69B72" strokeWidth="4" />
          <line x1="384" y1="64" x2="458" y2="64" stroke="#B69B72" strokeWidth="4" />
        </g>
      )}

      {typeId === "type-d" && (
        <g stroke="#191A18" fill="none">
          <rect x="108" y="76" width="344" height="228" strokeWidth="2.5" />
          <line x1="280" y1="76" x2="280" y2="304" strokeWidth="1.5" />
          <line x1="108" y1="210" x2="280" y2="210" strokeWidth="1.5" />
          <path d="M 280 154 A 26 26 0 0 1 306 180" stroke="#B69B72" strokeWidth="1" />
          <line x1="142" y1="76" x2="246" y2="76" stroke="#B69B72" strokeWidth="4" />
          <line x1="312" y1="76" x2="418" y2="76" stroke="#B69B72" strokeWidth="4" />
        </g>
      )}

      {/* Center Label */}
      <g textAnchor="middle">
        <text
          x="280"
          y="186"
          fill="#191A18"
          fontSize="13"
          fontWeight="500"
          letterSpacing="3"
          fontFamily="var(--font-montserrat), sans-serif"
        >
          {unit.name} · {unit.area}
        </text>
        <text
          x="280"
          y="206"
          fill="#6B6A65"
          fontSize="10"
          letterSpacing="2"
          fontFamily="var(--font-inter), sans-serif"
        >
          {unit.rooms.toUpperCase()}
        </text>
      </g>

      {/* Bottom Schematic Disclaimer Strip */}
      <text
        x="280"
        y="354"
        textAnchor="middle"
        fill="#9B815A"
        fontSize="9.5"
        letterSpacing="1.6"
        fontFamily="var(--font-montserrat), sans-serif"
      >
        {t.placeholders.schematicPlaceholder.toUpperCase()}
      </text>
    </svg>
  );
}
