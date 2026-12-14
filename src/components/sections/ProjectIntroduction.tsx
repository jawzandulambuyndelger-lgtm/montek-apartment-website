"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { projectAssets } from "@/data/assets";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";

function CountUpNumber({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReducedMotion = useReducedMotion();
  const [display, setDisplay] = useState<number>(target);

  useEffect(() => {
    if (!inView || prefersReducedMotion) {
      setDisplay(target);
      return;
    }

    const duration = 1100;
    const startTime = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.max(1, Math.round(eased * target)));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(target);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, prefersReducedMotion]);

  return <span ref={ref}>{display}</span>;
}

export function ProjectIntroduction() {
  const { language, t } = useLanguage();
  const isMn = language === "mn";

  const metrics: Array<{
    num: string;
    numericValue?: number;
    value: string;
    label: string;
  }> = [
    {
      num: "01",
      numericValue: 16,
      value: "16",
      label: isMn ? "ДАВХАР" : "FLOORS",
    },
    {
      num: "02",
      numericValue: 48,
      value: "48",
      label: isMn ? "АЙЛ" : "RESIDENCES",
    },
    {
      num: "03",
      numericValue: 1,
      value: "1",
      label: isMn ? "БЛОК" : "BLOCK",
    },
    {
      num: "04",
      numericValue: 4,
      value: "4",
      label: isMn
        ? "ОРОН СУУЦНЫ ДАВХАР ТУС БҮРД БАЙРЛАХ АЙЛЫН ТОО"
        : "APARTMENTS PER RESIDENTIAL FLOOR",
    },
    {
      num: "05",
      value: isMn ? "2027 ОНЫ II УЛИРАЛ" : "Q2 2027",
      label: isMn ? "АШИГЛАЛТАД ОРОХ ХУГАЦАА" : "COMPLETION TIMELINE",
    },
    {
      num: "06",
      value: isMn
        ? "СҮХБААТАР ДҮҮРЭГ, 11-Р ХОРОО"
        : "SUKHBAATAR DISTRICT, 11TH KHOROO",
      label: isMn ? "БАЙРШИЛ" : "LOCATION",
    },
  ];

  return (
    <section
      id="project-intro"
      className="bg-ivory py-20 sm:py-28 lg:py-32 text-charcoal"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Unified Left Editorial Intro + 6 Key Metrics | Right Official Exterior Rendering */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <SectionHeading
              label={t.intro.label}
              titleLine1={t.intro.titleLine1}
              titleLine2={t.intro.titleLine2}
            />

            <motion.p
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.7,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-xl text-base font-light leading-relaxed text-charcoal/80"
            >
              {isMn
                ? "MONTEK APARTMENT нь Улаанбаатар хотын Сүхбаатар дүүргийн 11-р хороо, Элистэйн гудамжинд байрлах 16 давхар, 48 айлын орон сууцны төсөл юм. Орчин үеийн хотын амьдралд нийцсэн орон зай, тав тухтай төлөвлөлтийг нэг дор."
                : t.intro.description}
            </motion.p>

            {/* 6 Key Project Metrics integrated directly into the Project block */}
            <div className="mt-8 grid grid-cols-2 gap-px border border-beige bg-beige">
              {metrics.map((item, idx) => (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.55,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex flex-col justify-between bg-soft-white p-4 sm:p-5 transition-colors duration-300 hover:bg-ivory/70"
                >
                  <span className="font-heading text-[10px] font-medium tracking-[0.22em] text-gold">
                    {item.num}
                  </span>
                  <div className="mt-2.5">
                    <p className="font-heading text-lg sm:text-xl font-light tracking-wide text-charcoal leading-snug">
                      {item.numericValue !== undefined ? (
                        <CountUpNumber target={item.numericValue} />
                      ) : (
                        item.value
                      )}
                    </p>
                    <p className="mt-1 font-heading text-[9px] font-medium uppercase tracking-[0.16em] text-muted leading-relaxed">
                      {item.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <ImagePlaceholder
              asset={projectAssets.projectIntro}
              variant="light"
              className="w-full"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
