"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionHeadingProps {
  label: string;
  titleLine1: string;
  titleLine2?: string;
  theme?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  label,
  titleLine1,
  titleLine2,
  theme = "light",
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const textColor = theme === "dark" ? "text-soft-white" : "text-charcoal";
  const alignClass = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col ${alignClass} ${className}`}
    >
      <div className="flex items-center gap-3 mb-5">
        <span className="h-px w-8 bg-gold" aria-hidden="true" />
        <span className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-gold">
          {label}
        </span>
      </div>
      <h2
        className={`font-heading text-3xl md:text-5xl font-light uppercase leading-[1.15] tracking-wide ${textColor}`}
      >
        <span className="block">{titleLine1}</span>
        {titleLine2 && <span className="block mt-1">{titleLine2}</span>}
      </h2>
    </motion.div>
  );
}
