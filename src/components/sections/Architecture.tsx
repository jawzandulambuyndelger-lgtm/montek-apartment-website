"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { projectAssets } from "@/data/assets";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

export function Architecture() {
  const { t } = useLanguage();

  return (
    <section className="bg-charcoal py-24 sm:py-32 lg:py-36 text-soft-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Heading + Confirmed Features */}
          <div className="lg:col-span-5">
            <SectionHeading
              label={t.architecture.label}
              titleLine1={t.architecture.title}
              theme="dark"
            />
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-sm sm:text-base font-light leading-relaxed text-beige/80"
            >
              {t.architecture.lead}
            </motion.p>

            {/* Editorial Feature List — strictly confirmed facts only */}
            <ul className="mt-10 divide-y divide-soft-white/10 border-y border-soft-white/10">
              {t.architecture.features.map((feature, index) => (
                <motion.li
                  key={feature}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex items-baseline gap-5 py-4 transition-colors duration-300 hover:bg-soft-white/[0.04] px-2 -mx-2 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-gold/70 after:transition-all after:duration-300 hover:after:w-full"
                >
                  <span className="font-heading text-[11px] font-medium tracking-[0.2em] text-gold transition-transform duration-200 group-hover:translate-x-0.5">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm sm:text-base font-light text-soft-white/90 transition-colors duration-200 group-hover:text-soft-white">
                    {feature}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Right Architectural Image Frame — Official Complete Exterior Rendering */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group"
            >
              <ImagePlaceholder
                asset={projectAssets.architecture.primary}
                variant="dark"
                className="w-full"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
