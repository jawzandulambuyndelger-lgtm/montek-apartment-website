"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { contactInfo } from "@/data/assets";

const FOOTER_LINKS = [
  { href: "#hero", key: "home" as const },
  { href: "#project", key: "project" as const },
  { href: "#building", key: "residences" as const },
  { href: "#location", key: "location" as const },
  { href: "#contact", key: "contact" as const },
];

export function Footer() {
  const { t } = useLanguage();

  return (
    <motion.footer
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="bg-charcoal text-soft-white border-t border-soft-white/10 pb-24 md:pb-0"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label={t.meta.brandName}
            >
              <Image
                src="/images/montek-logo.png"
                alt={t.meta.brandName}
                width={160}
                height={52}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-beige/75">
              {t.hero.supportingText}
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
              {t.footer.navigationTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-soft-white/80 transition-colors hover:text-gold"
                  >
                    {t.nav[link.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-2">
            <h3 className="font-heading text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-5 space-y-3">
              {contactInfo.phones.map((phone) => (
                <li key={phone.href}>
                  <a
                    href={phone.href}
                    className="text-sm tracking-wide text-soft-white/85 transition-colors hover:text-gold"
                  >
                    {phone.display}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Address Column */}
          <div className="lg:col-span-3">
            <h3 className="font-heading text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
              {t.footer.addressTitle}
            </h3>
            <p className="mt-5 text-sm leading-relaxed text-soft-white/80">
              {t.footer.address}
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-14 flex flex-col gap-2 border-t border-soft-white/10 pt-8 text-xs text-beige/60 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-heading tracking-[0.16em]">{t.footer.copyright}</p>
          <p>{t.footer.rights}</p>
          <a
            href="#hero"
            aria-label="Back to top"
            className="group inline-flex h-8 w-8 items-center justify-center border border-soft-white/20 text-soft-white/70 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
          >
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
