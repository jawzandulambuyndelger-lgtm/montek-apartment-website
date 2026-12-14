"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Maximize2 } from "lucide-react";
import type { ApartmentTypeId } from "@/data/translations";
import { projectAssets } from "@/data/assets";
import { useLanguage } from "@/context/LanguageContext";
import { FloorPlanSchematic } from "./FloorPlanSchematic";

interface ApartmentCardProps {
  typeId: ApartmentTypeId;
  index: number;
  onViewPlan: (typeId: ApartmentTypeId) => void;
}

export function ApartmentCard({
  typeId,
  index,
  onViewPlan,
}: ApartmentCardProps) {
  const { language, t } = useLanguage();
  const unit = t.apartments.units[typeId];
  const asset = projectAssets.floorPlans[typeId];

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col border border-beige bg-soft-white transition-all duration-400 hover:border-gold"
    >
      {/* Top Header Row */}
      <div className="flex items-center justify-between border-b border-beige/70 px-6 py-5">
        <h3 className="font-heading text-lg font-medium tracking-[0.2em] text-charcoal">
          {unit.name}
        </h3>
        <span className="border border-beige px-2.5 py-1 font-heading text-[10px] uppercase tracking-[0.16em] text-muted">
          {t.apartments.officialPlanBadge}
        </span>
      </div>

      {/* Floor Plan Visual */}
      <button
        type="button"
        onClick={() => onViewPlan(typeId)}
        aria-label={`${unit.name} — ${t.apartments.viewPlanButton}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-soft-white p-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-gold"
      >
        <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          {asset.src ? (
            <Image
              src={asset.src}
              alt={asset.alt[language]}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-contain p-4"
            />
          ) : (
            <FloorPlanSchematic typeId={typeId} />
          )}
        </div>
        <span className="pointer-events-none absolute right-4 bottom-4 flex h-9 w-9 items-center justify-center border border-beige bg-soft-white/95 text-charcoal opacity-0 transition-all duration-300 group-hover:opacity-100 group-hover:border-gold group-hover:text-gold">
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </span>
      </button>

      {/* Specs & CTA */}
      <div className="mt-auto border-t border-beige/70 p-6">
        <div className="grid grid-cols-2 gap-4 pb-6">
          <div>
            <p className="font-heading text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
              {t.apartments.areaLabel}
            </p>
            <p className="mt-1.5 font-heading text-2xl font-light text-charcoal">
              {unit.area}
            </p>
          </div>
          <div className="border-l border-beige/80 pl-4">
            <p className="font-heading text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
              {t.apartments.roomsLabel}
            </p>
            <p className="mt-1.5 font-heading text-2xl font-light text-charcoal">
              {unit.rooms}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onViewPlan(typeId)}
          className="w-full border border-charcoal bg-transparent py-3.5 font-heading text-[11px] font-medium uppercase tracking-[0.22em] text-charcoal transition-all duration-300 hover:bg-charcoal hover:text-soft-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          {t.apartments.viewPlanButton}
        </button>
      </div>
    </motion.article>
  );
}
