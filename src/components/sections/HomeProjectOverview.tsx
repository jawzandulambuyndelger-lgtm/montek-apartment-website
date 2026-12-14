"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export function HomeProjectOverview() {
  const { language } = useLanguage();
  const isMn = language === "mn";

  return (
    <section className="relative overflow-hidden bg-charcoal py-20 sm:py-24 text-soft-white">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(191,163,115,0.14),transparent_55%)]"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 items-center gap-10 border border-gold/25 bg-charcoal/80 p-8 sm:p-12 lg:grid-cols-12 lg:gap-12"
        >
          {/* Left Large 60-Month Highlight */}
          <div className="lg:col-span-5 lg:border-r lg:border-soft-white/10 lg:pr-10">
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-8 bg-gold" aria-hidden="true" />
              <span className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-gold">
                {isMn ? "ТӨЛБӨРИЙН УЯН ХАТАН НӨХЦӨЛ" : "FLEXIBLE PAYMENT TERMS"}
              </span>
            </div>
            <div className="mt-6 flex items-baseline gap-3">
              <span className="font-heading text-6xl font-light tracking-tight text-gold sm:text-7xl">
                60
              </span>
              <span className="font-heading text-sm font-medium uppercase tracking-[0.22em] text-soft-white/85">
                {isMn ? "САРЫН ХУГАЦАА" : "MONTHS"}
              </span>
            </div>
            <p className="mt-2 font-heading text-xs uppercase tracking-[0.2em] text-beige/70">
              {isMn ? "Хүүгүй хувь лизинг" : "Interest-Free Direct Leasing"}
            </p>
          </div>

          {/* Right Offer Copy & Pills */}
          <div className="lg:col-span-7">
            <h3 className="font-heading text-xl font-light leading-snug tracking-wide text-soft-white sm:text-2xl">
              {isMn
                ? "20%–50% урьдчилгаа төлөөд 60 сарын хугацаатай хүүгүй хувь лизингээр авах боломж"
                : "Pay 20%–50% down payment and acquire with 60-month interest-free direct leasing"}
            </h3>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <span className="border border-gold/40 bg-gold/10 px-3.5 py-1.5 font-heading text-[11px] uppercase tracking-[0.16em] text-gold">
                {isMn ? "20%–50% урьдчилгаа" : "20%–50% Down Payment"}
              </span>
              <span className="border border-soft-white/15 bg-soft-white/5 px-3.5 py-1.5 font-heading text-[11px] uppercase tracking-[0.16em] text-soft-white/90">
                {isMn ? "60 сарын хугацаа" : "60-Month Term"}
              </span>
              <span className="border border-soft-white/15 bg-soft-white/5 px-3.5 py-1.5 font-heading text-[11px] uppercase tracking-[0.16em] text-soft-white/90">
                {isMn ? "Хүүгүй хувь лизинг" : "Interest-Free Leasing"}
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
