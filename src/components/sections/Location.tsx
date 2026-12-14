"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Location() {
  const { language } = useLanguage();
  const isMn = language === "mn";

  return (
    <section
      id="location"
      className="relative border-t border-beige bg-charcoal py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <SectionHeading
          label={isMn ? "04 / БАЙРШИЛ БА ОРЧИН" : "04 / LOCATION"}
          titleLine1={isMn ? "БАЙРШИЛ" : "LOCATION"}
          theme="dark"
          className="mb-10"
        />

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Left: Aerial Drone Location Photo (object-contain so MONTEK APARTMENT label is never clipped) */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[16/9] lg:aspect-auto lg:min-h-[540px] lg:col-span-7 overflow-hidden border border-soft-white/15 bg-[#12161B] shadow-2xl"
          >
            <Image
              src="/images/location-aerial.png"
              alt={
                isMn
                  ? "MONTEK APARTMENT — Байршлын дрон зураг (Сүхбаатарын талбай, Номин супермаркет)"
                  : "MONTEK APARTMENT — Aerial Location View"
              }
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-contain"
            />
          </motion.div>

          {/* Right: Official Location & Nearby Distances Infographic */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[3/4] lg:aspect-auto lg:min-h-[540px] lg:col-span-5 overflow-hidden border border-soft-white/15 bg-[#1B2430] shadow-2xl"
          >
            <Image
              src="/images/location-info.png"
              alt={
                isMn
                  ? "MONTEK APARTMENT — Байршил ба ойролцоох үйлчилгээ (1.8 км)"
                  : "MONTEK APARTMENT — Location & Nearby Amenities (1.8 km)"
              }
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-contain"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
