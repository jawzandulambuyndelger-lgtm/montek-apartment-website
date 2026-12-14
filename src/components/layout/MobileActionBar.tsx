"use client";

import React from "react";
import { Phone } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { contactInfo } from "@/data/assets";

export function MobileActionBar() {
  const { t } = useLanguage();

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-soft-white/10 bg-charcoal/95 backdrop-blur-md md:hidden pb-safe">
      <a
        href={contactInfo.phones[0].href}
        className="flex w-full items-center justify-center gap-2 py-4 font-heading text-xs font-medium uppercase tracking-[0.18em] text-soft-white active:bg-charcoal-light"
      >
        <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
        <span>{t.mobileBar.call}</span>
      </a>
    </div>
  );
}
