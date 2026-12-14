"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";
import { contactInfo } from "@/data/assets";
import { useLanguage } from "@/context/LanguageContext";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  const { t } = useLanguage();

  return (
    <section
      id="contact"
      className="border-t border-beige bg-soft-white py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <SectionHeading
            label={t.contact.label}
            titleLine1={t.contact.titleLine1}
            titleLine2={t.contact.titleLine2}
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="mt-7 text-base font-light leading-relaxed text-charcoal/80"
          >
            {t.contact.description}
          </motion.p>

          {/* Confirmed Sales Numbers */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.65, delay: 0.22 }}
            className="mt-10 border-t border-beige pt-8"
          >
            <p className="font-heading text-xs font-medium uppercase tracking-[0.2em] text-gold">
              {t.contact.salesLinesLabel}
            </p>
            <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:gap-10">
              {contactInfo.phones.map((phoneItem) => (
                <a
                  key={phoneItem.href}
                  href={phoneItem.href}
                  className="group inline-flex items-center gap-3.5 font-heading text-2xl sm:text-3xl font-light tracking-wide text-charcoal transition-colors hover:text-gold"
                >
                  <Phone
                    className="h-5 w-5 text-gold transition-transform duration-300 group-hover:scale-110"
                    aria-hidden="true"
                  />
                  <span>{phoneItem.display}</span>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
