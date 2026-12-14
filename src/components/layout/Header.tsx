"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

interface NavItem {
  id: string;
  label: { mn: string; en: string };
}

const NAV_ITEMS: NavItem[] = [
  { id: "hero", label: { mn: "НҮҮР", en: "HOME" } },
  { id: "project", label: { mn: "ТӨСЛИЙН ТУХАЙ", en: "THE PROJECT" } },
  { id: "building", label: { mn: "БАРИЛГЫН СОНГОЛТ", en: "RESIDENCES" } },
  { id: "payment", label: { mn: "ТӨЛБӨРИЙН НӨХЦӨЛ", en: "PAYMENT" } },
  { id: "location", label: { mn: "БАЙРШИЛ", en: "LOCATION" } },
  { id: "contact", label: { mn: "ХОЛБОО БАРИХ", en: "CONTACT" } },
];

export function Header() {
  const { language, setLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Track currently visible section via IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleRatios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }

        let bestId = "";
        let bestRatio = 0;
        for (const id of sectionIds) {
          const ratio = visibleRatios.get(id) ?? 0;
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveSection(bestId);
        }
      },
      {
        rootMargin: "-20% 0px -45% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75, 1],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setActiveSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "bg-charcoal/95 backdrop-blur-md border-b border-soft-white/10 py-3"
            : "bg-gradient-to-b from-charcoal/80 to-transparent py-4 lg:py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("hero");
            }}
            className="group flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label={t.meta.brandName}
          >
            <Image
              src="/images/montek-logo.png"
              alt={t.meta.brandName}
              width={140}
              height={46}
              priority
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </a>

          {/* Desktop & Tablet Navigation */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`relative py-1 font-heading text-[10px] xl:text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 after:absolute after:bottom-0 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-300 ${
                    isActive
                      ? "text-gold after:w-full"
                      : "text-soft-white/85 hover:text-gold after:w-0 hover:after:w-full"
                  }`}
                >
                  {item.label[language]}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Language Switch */}
          <div className="hidden lg:flex items-center">
            <div
              role="group"
              aria-label={t.nav.languageSwitchAria}
              className="inline-flex items-center border border-soft-white/25 text-[10px] font-heading tracking-[0.18em]"
            >
              <button
                type="button"
                onClick={() => setLanguage("mn")}
                aria-pressed={language === "mn"}
                className={`px-2.5 py-1.5 transition-colors cursor-pointer ${
                  language === "mn"
                    ? "bg-gold text-charcoal font-semibold"
                    : "text-soft-white/80 hover:text-soft-white"
                }`}
              >
                MN
              </button>
              <button
                type="button"
                onClick={() => setLanguage("en")}
                aria-pressed={language === "en"}
                className={`px-2.5 py-1.5 transition-colors cursor-pointer ${
                  language === "en"
                    ? "bg-gold text-charcoal font-semibold"
                    : "text-soft-white/80 hover:text-soft-white"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setLanguage(language === "mn" ? "en" : "mn")}
              aria-label={t.nav.languageSwitchAria}
              className="border border-soft-white/30 px-2.5 py-1.5 font-heading text-[10px] tracking-[0.18em] text-soft-white cursor-pointer"
            >
              {language === "mn" ? "EN" : "MN"}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label={t.nav.openMenu}
              className="flex h-10 w-10 items-center justify-center border border-soft-white/25 text-soft-white hover:border-gold hover:text-gold cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-charcoal/98 backdrop-blur-md lg:hidden"
          >
            <div className="flex h-full flex-col justify-between p-6">
              <div className="flex items-center justify-between">
                <Image
                  src="/images/montek-logo.png"
                  alt={t.meta.brandName}
                  width={130}
                  height={42}
                  className="h-9 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label={t.nav.closeMenu}
                  className="flex h-10 w-10 items-center justify-center border border-soft-white/25 text-soft-white hover:border-gold hover:text-gold cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-5">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className={`font-heading text-xl font-light uppercase tracking-[0.2em] transition-colors ${
                        isActive ? "text-gold" : "text-soft-white hover:text-gold"
                      }`}
                    >
                      {item.label[language]}
                    </a>
                  );
                })}
              </nav>

              <div />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
