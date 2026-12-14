"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { projectAssets } from "@/data/assets";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const { language, t } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const heroAsset = projectAssets.hero;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-charcoal text-soft-white"
    >
      {/* Background Architectural Layer with Slow Cinematic Zoom */}
      <motion.div
        initial={prefersReducedMotion ? { scale: 1 } : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 14, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 z-0"
      >
        {heroAsset.src ? (
          <Image
            src={heroAsset.src}
            alt={heroAsset.alt[language]}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        ) : (
          /* Refined architectural elevation atmosphere until official hero render is supplied */
          <div className="relative h-full w-full bg-charcoal">
            <svg
              viewBox="0 0 1600 900"
              preserveAspectRatio="xMidYMid slice"
              className="h-full w-full opacity-55"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id="hero-glow" cx="72%" cy="38%" r="55%">
                  <stop offset="0%" stopColor="#B69B72" stopOpacity="0.22" />
                  <stop offset="60%" stopColor="#191A18" stopOpacity="0.06" />
                  <stop offset="100%" stopColor="#191A18" stopOpacity="0" />
                </radialGradient>
                <pattern
                  id="hero-grid"
                  width="80"
                  height="80"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 80 0 L 0 0 0 80"
                    fill="none"
                    stroke="rgba(245,243,238,0.04)"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>

              <rect width="1600" height="900" fill="url(#hero-grid)" />
              <rect width="1600" height="900" fill="url(#hero-glow)" />

              {/* Minimalist 16-floor residential silhouette on the right */}
              <g
                stroke="rgba(182, 155, 114, 0.28)"
                strokeWidth="1"
                fill="none"
              >
                <rect x="920" y="110" width="420" height="710" />
                <rect x="955" y="145" width="350" height="640" />
                {/* 16 Floor slabs */}
                {Array.from({ length: 16 }).map((_, i) => (
                  <line
                    key={i}
                    x1="955"
                    y1={185 + i * 37}
                    x2="1305"
                    y2={185 + i * 37}
                    strokeOpacity={i === 14 ? "0.6" : "0.35"}
                  />
                ))}
                {/* Vertical structural rhythm */}
                <line x1="1042" y1="145" x2="1042" y2="785" />
                <line
                  x1="1130"
                  y1="110"
                  x2="1130"
                  y2="820"
                  strokeOpacity="0.55"
                />
                <line x1="1218" y1="145" x2="1218" y2="785" />
                {/* Architectural horizon line */}
                <line
                  x1="120"
                  y1="820"
                  x2="1480"
                  y2="820"
                  strokeOpacity="0.3"
                />
              </g>
            </svg>
          </div>
        )}
      </motion.div>

      {/* Subtle Dark Overlay for Text Readability */}
      <div
        className="absolute inset-0 z-10 bg-gradient-to-r from-charcoal/90 via-charcoal/70 to-charcoal/40"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 z-10 bg-gradient-to-t from-charcoal/85 via-transparent to-charcoal/45"
        aria-hidden="true"
      />

      {/* Hero Editorial Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10 pt-28 pb-24">
        <div className="max-w-3xl">
          {/* English Subtitle / Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 flex items-center gap-4"
          >
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            <p className="font-heading text-[11px] sm:text-xs font-medium uppercase tracking-[0.32em] text-gold">
              {t.hero.subtitle}
            </p>
          </motion.div>

          {/* Main Headline */}
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-light uppercase leading-[1.1] tracking-[0.04em] text-soft-white">
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="block"
            >
              {t.hero.headlineLine1}
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.85,
                delay: 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="block mt-1.5 text-beige"
            >
              {t.hero.headlineLine2}
            </motion.span>
          </h1>

          {/* Supporting Text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8 max-w-xl text-base sm:text-lg font-light leading-relaxed text-soft-white/80"
          >
            {t.hero.supportingText}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.78,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <Button href="#project" variant="primary" size="lg">
              {t.hero.ctaProject}
            </Button>
            <Button href="#building" variant="outline" size="lg">
              {t.hero.ctaResidences}
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
