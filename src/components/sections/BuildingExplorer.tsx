"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  Layers,
  Maximize2,
  X,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import type { ApartmentTypeId } from "@/data/translations";
import {
  commercialFloors,
  projectAssets,
} from "@/data/assets";
import { useLanguage } from "@/context/LanguageContext";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ApartmentRoomExplorer } from "@/components/sections/ApartmentRoomExplorer";

type SelectableFloor =
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15;

interface FloorPolygon {
  floor: SelectableFloor;
  kind: "commercial" | "residential";
  points: string;
  labelX: number;
  labelY: number;
}

/**
 * Computes perspective-accurate 6-point SVG polygons (wrapping front facade + right side wall)
 * aligned to the 16:9 official MONTEK exterior building image (viewBox 0 0 1600 900).
 *
 * Calibrated tower vertices in 1600x900 coordinates:
 * - Top of Floor 15:    left (934, 174), ridge (1206, 94),  right (1324, 184)
 * - Bottom of Floor 4:  left (934, 650), ridge (1206, 642), right (1324, 656)
 * - Floor 3 bottom:     left (934, 690), ridge (1206, 686), right (1324, 696)
 * - Floor 2 bottom:     left (934, 738), ridge (1206, 738), right (1324, 742)
 * - Floor 1 bottom:     left (934, 788), ridge (1206, 792), right (1324, 788)
 */
function buildFloorPolygons(): FloorPolygon[] {
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const polygons: FloorPolygon[] = [];

  // Residential floors 15 down to 4 (12 equal perspective bands)
  for (let i = 0; i < 12; i++) {
    const floor = (15 - i) as SelectableFloor;
    const t0 = i / 12;
    const t1 = (i + 1) / 12;

    const lx0 = 934;
    const ly0 = lerp(174, 650, t0);
    const rx0 = 1206;
    const ry0 = lerp(94, 642, t0);
    const ex0 = 1324;
    const ey0 = lerp(184, 656, t0);

    const lx1 = 934;
    const ly1 = lerp(174, 650, t1);
    const rx1 = 1206;
    const ry1 = lerp(94, 642, t1);
    const ex1 = 1324;
    const ey1 = lerp(184, 656, t1);

    polygons.push({
      floor,
      kind: "residential",
      points: `${lx0.toFixed(1)},${ly0.toFixed(1)} ${rx0.toFixed(1)},${ry0.toFixed(1)} ${ex0.toFixed(1)},${ey0.toFixed(1)} ${ex1.toFixed(1)},${ey1.toFixed(1)} ${rx1.toFixed(1)},${ry1.toFixed(1)} ${lx1.toFixed(1)},${ly1.toFixed(1)}`,
      labelX: lx0 - 18,
      labelY: (ly0 + ly1) / 2,
    });
  }

  // Commercial floors 3, 2, 1 (aligned to actual podium windows)
  const commercialBands: Array<{
    floor: 1 | 2 | 3;
    top: [number, number, number];
    bottom: [number, number, number];
  }> = [
    { floor: 3, top: [650, 642, 656], bottom: [690, 686, 696] },
    { floor: 2, top: [690, 686, 696], bottom: [738, 738, 742] },
    { floor: 1, top: [738, 738, 742], bottom: [788, 792, 788] },
  ];

  for (const band of commercialBands) {
    const [ly0, ry0, ey0] = band.top;
    const [ly1, ry1, ey1] = band.bottom;

    polygons.push({
      floor: band.floor,
      kind: "commercial",
      points: `934,${ly0.toFixed(1)} 1206,${ry0.toFixed(1)} 1324,${ey0.toFixed(1)} 1324,${ey1.toFixed(1)} 1206,${ry1.toFixed(1)} 934,${ly1.toFixed(1)}`,
      labelX: 916,
      labelY: (ly0 + ly1) / 2,
    });
  }

  return polygons;
}

const FLOOR_POLYGONS = buildFloorPolygons();
const RESIDENTIAL_FLOORS: SelectableFloor[] = [
  4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
];
const COMMERCIAL_FLOORS: Array<1 | 2 | 3> = [1, 2, 3];
const APARTMENT_TYPES: ApartmentTypeId[] = [
  "type-a",
  "type-b",
  "type-c",
  "type-d",
];

const WINDOW_ORIENTATION: Record<ApartmentTypeId, { mn: string; en: string }> = {
  "type-a": { mn: "Хойд", en: "North" },
  "type-b": { mn: "Өмнө", en: "South" },
  "type-c": { mn: "Өмнө", en: "South" },
  "type-d": { mn: "Зүүн хойд", en: "Northeast" },
};

interface LightboxState {
  images: Array<{ src: string; label: string }>;
  index: number;
}

export function BuildingExplorer() {
  const router = useRouter();
  const { language, t, setSelectedApartment } = useLanguage();
  const isMn = language === "mn";

  const [selectedFloor, setSelectedFloor] = useState<SelectableFloor>(1);
  const [hoveredFloor, setHoveredFloor] = useState<SelectableFloor | null>(
    null
  );
  const [selectedApartmentType, setSelectedApartmentType] =
    useState<ApartmentTypeId>("type-a");
  const [modalApartmentType, setModalApartmentType] =
    useState<ApartmentTypeId | null>(null);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const [downPaymentPct, setDownPaymentPct] = useState<20 | 30 | 50 | 100>(20);
  const [customPriceInput, setCustomPriceInput] = useState<string>("");

  const parsedPrice = useMemo(() => {
    const cleaned = customPriceInput.replace(/[^\d]/g, "");
    if (!cleaned) return null;
    const num = Number(cleaned);
    return Number.isFinite(num) && num > 0 ? num : null;
  }, [customPriceInput]);

  const downPaymentAmount =
    parsedPrice !== null
      ? downPaymentPct === 100
        ? parsedPrice
        : Math.round((parsedPrice * downPaymentPct) / 100)
      : null;

  const remainingBalance =
    parsedPrice !== null && downPaymentAmount !== null
      ? downPaymentPct === 100
        ? 0
        : parsedPrice - downPaymentAmount
      : null;

  const formatMnt = (val: number) =>
    `${val.toLocaleString("en-US")} ₮`;

  // Display hovered floor live in the info panel; revert to clicked floor on mouse leave
  const displayedFloor = hoveredFloor ?? selectedFloor;
  const isCommercial = displayedFloor <= 3;
  const activeCommercial = isCommercial
    ? commercialFloors[displayedFloor as 1 | 2 | 3]
    : null;

  // Lock body scroll & close apartment details modal on ESC
  useEffect(() => {
    if (!modalApartmentType) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalApartmentType(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [modalApartmentType]);

  useEffect(() => {
    if (!lightbox) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") {
        setLightbox((curr) =>
          curr
            ? {
                ...curr,
                index:
                  (curr.index - 1 + curr.images.length) % curr.images.length,
              }
            : null
        );
      }
      if (e.key === "ArrowRight") {
        setLightbox((curr) =>
          curr
            ? {
                ...curr,
                index: (curr.index + 1) % curr.images.length,
              }
            : null
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightbox]);

  const handleInquireUnit = (option: ApartmentTypeId | "commercial") => {
    const mapped =
      option === "commercial"
        ? "commercial"
        : option === "type-c"
          ? "3-room"
          : "2-room";
    setSelectedApartment(mapped);
    setModalApartmentType(null);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", "#contact");
    } else {
      router.push("/#contact");
    }
  };

  const getPolygonStyle = (
    floor: SelectableFloor,
    isSelected: boolean,
    isHovered: boolean
  ) => {
    if (floor <= 3) {
      const c = commercialFloors[floor as 1 | 2 | 3];
      if (isSelected) {
        return { fill: c.accentBg, stroke: c.accentBorder, strokeWidth: 2.5 };
      }
      if (isHovered) {
        return { fill: c.accentBg, stroke: "#FFFFFF", strokeWidth: 2 };
      }
      return { fill: "transparent", stroke: "transparent", strokeWidth: 1 };
    }

    if (isSelected) {
      return {
        fill: "rgba(182, 155, 114, 0.42)",
        stroke: "rgba(182, 155, 114, 0.98)",
        strokeWidth: 2.5,
      };
    }
    if (isHovered) {
      return {
        fill: "rgba(182, 155, 114, 0.28)",
        stroke: "rgba(255, 255, 255, 0.9)",
        strokeWidth: 2,
      };
    }
    return { fill: "transparent", stroke: "transparent", strokeWidth: 1 };
  };

  const modalUnit = modalApartmentType
    ? t.apartments.units[modalApartmentType]
    : null;

  return (
    <section
      id="building-explorer"
      className="border-t border-beige bg-ivory py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            label={
              isMn ? "03 / ДАВХРЫН СОНГОЛТ" : "03 / INTERACTIVE BUILDING"
            }
            titleLine1={
              isMn ? "БАРИЛГЫН ДАВХРУУДТАЙ" : "EXPLORE THE BUILDING"
            }
            titleLine2={isMn ? "ТАНИЛЦАХ." : "FLOOR BY FLOOR."}
          />
          <p className="max-w-md text-sm sm:text-base font-light leading-relaxed text-muted">
            {isMn
              ? "Барилгын фасад дээрх давхар дээр хулганаа аваачих эсвэл дарж 1–3 давхрын худалдаа, үйлчилгээ болон 4–15 давхрын орон сууцны төлөвлөлтийг үзнэ үү."
              : "Hover or click directly on the building facade to inspect commercial floors 1–3 and residential floors 4–15."}
          </p>
        </div>

        {/* Main Interactive Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Official 16:9 Building Exterior + Perspective-Accurate SVG Polygons */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="relative w-full overflow-hidden border border-beige bg-charcoal aspect-[16/9]">
              <Image
                src={
                  projectAssets.buildingExterior.src ??
                  "/images/building/montek-exterior.png"
                }
                alt={projectAssets.buildingExterior.alt[language]}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
                priority
              />

              {/* Perspective-Accurate SVG Polygon Overlays */}
              <svg
                viewBox="0 0 1600 900"
                preserveAspectRatio="xMidYMid slice"
                className="absolute inset-0 h-full w-full"
                role="group"
                aria-label={
                  isMn
                    ? "Барилгын давхар сонгох хэсэг"
                    : "Interactive building floor overlays"
                }
                onMouseLeave={() => setHoveredFloor(null)}
              >
                {FLOOR_POLYGONS.map((poly) => {
                  const isSelected = selectedFloor === poly.floor;
                  const isHovered = hoveredFloor === poly.floor;
                  const style = getPolygonStyle(
                    poly.floor,
                    isSelected,
                    isHovered
                  );

                  return (
                    <g
                      key={poly.floor}
                      role="button"
                      tabIndex={0}
                      aria-label={
                        isMn
                          ? `${poly.floor}-р давхар (${poly.kind === "commercial" ? "Худалдаа, үйлчилгээ" : "Орон сууц"})`
                          : `Floor ${poly.floor} (${poly.kind === "commercial" ? "Commercial" : "Residential"})`
                      }
                      aria-pressed={isSelected}
                      onClick={() => setSelectedFloor(poly.floor)}
                      onMouseEnter={() => setHoveredFloor(poly.floor)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedFloor(poly.floor);
                        }
                      }}
                      className="cursor-pointer focus:outline-none"
                    >
                      <polygon
                        points={poly.points}
                        fill={style.fill}
                        stroke={style.stroke}
                        strokeWidth={style.strokeWidth}
                        className="transition-all duration-200"
                      />
                      {(isSelected || isHovered) && (
                        <g className="pointer-events-none">
                          <rect
                            x={poly.labelX - 54}
                            y={poly.labelY - 16}
                            width="52"
                            height="32"
                            rx="4"
                            fill="rgba(25, 26, 24, 0.92)"
                            stroke={
                              poly.floor <= 3
                                ? commercialFloors[poly.floor as 1 | 2 | 3]
                                    .accentColor
                                : "#B69B72"
                            }
                            strokeWidth="1.5"
                          />
                          <text
                            x={poly.labelX - 28}
                            y={poly.labelY + 5}
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="15"
                            fontWeight="600"
                            fontFamily="var(--font-montserrat), sans-serif"
                          >
                            {poly.floor}F
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Color Legend */}
              <div className="pointer-events-none absolute bottom-3 left-3 flex flex-wrap items-center gap-3 bg-charcoal/85 px-3.5 py-2 text-[10px] font-heading uppercase tracking-[0.18em] text-soft-white backdrop-blur-sm">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#D97736]" />
                  1F
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#0EA5B7]" />
                  2F
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#7C5CBF]" />
                  3F
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                  4F–15F
                </span>
              </div>
            </div>

            {/* Responsive Floor Selector Controls */}
            <div className="border border-beige bg-soft-white p-5 space-y-4">
              <div>
                <p className="font-heading text-[10px] font-medium uppercase tracking-[0.24em] text-muted mb-2.5">
                  {isMn
                    ? "ХУДАЛДАА, ҮЙЛЧИЛГЭЭНИЙ ДАВХАР (1–3) · НИЙТ 647.09 m²"
                    : "COMMERCIAL FLOORS (1–3) · TOTAL 647.09 m²"}
                </p>
                <div className="grid grid-cols-3 gap-2.5">
                  {COMMERCIAL_FLOORS.map((floorNum) => {
                    const data = commercialFloors[floorNum];
                    const active = selectedFloor === floorNum;
                    return (
                      <button
                        key={floorNum}
                        type="button"
                        onClick={() => setSelectedFloor(floorNum)}
                        style={
                          active
                            ? {
                                backgroundColor: data.accentColor,
                                borderColor: data.accentColor,
                                color: "#FFFFFF",
                              }
                            : undefined
                        }
                        className={`flex flex-col items-start border px-3.5 py-2.5 text-left transition-all duration-200 cursor-pointer ${
                          active
                            ? ""
                            : "border-beige bg-ivory/60 text-charcoal hover:border-charcoal"
                        }`}
                      >
                        <span className="font-heading text-xs font-semibold tracking-[0.16em]">
                          {isMn ? `${floorNum}-Р ДАВХАР` : `FLOOR ${floorNum}`}
                        </span>
                        <span
                          className={`mt-0.5 text-[11px] ${
                            active ? "text-soft-white/90" : "text-muted"
                          }`}
                        >
                          {data.totalArea}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-beige/70 pt-4">
                <p className="font-heading text-[10px] font-medium uppercase tracking-[0.24em] text-muted mb-2.5">
                  {isMn
                    ? "ОРОН СУУЦНЫ ДАВХАР (4–15) · 12 ДАВХАР × 4 АЙЛ = 48 АЙЛ"
                    : "RESIDENTIAL FLOORS (4–15) · 12 FLOORS × 4 UNITS = 48 APARTMENTS"}
                </p>
                <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                  {RESIDENTIAL_FLOORS.map((floorNum) => {
                    const active = selectedFloor === floorNum;
                    return (
                      <button
                        key={floorNum}
                        type="button"
                        onClick={() => setSelectedFloor(floorNum)}
                        className={`border py-2 font-heading text-xs font-medium tracking-[0.14em] transition-all duration-200 cursor-pointer ${
                          active
                            ? "border-gold bg-gold text-soft-white"
                            : "border-beige bg-ivory/60 text-charcoal hover:border-gold"
                        }`}
                      >
                        {floorNum}F
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Upgraded Floor Information Panel */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              {isCommercial && activeCommercial ? (
                <motion.div
                  key={`commercial-${activeCommercial.floor}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="flex h-full flex-col border border-beige bg-soft-white"
                >
                  <div
                    className="border-b border-beige px-6 py-5"
                    style={{
                      borderTopWidth: "4px",
                      borderTopColor: activeCommercial.accentColor,
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span
                        className="inline-flex items-center gap-2 font-heading text-[10px] font-medium uppercase tracking-[0.24em]"
                        style={{ color: activeCommercial.accentColor }}
                      >
                        <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
                        {isMn ? "ХУДАЛДАА, ҮЙЛЧИЛГЭЭ" : "COMMERCIAL & SERVICE"}
                      </span>
                      <span className="font-heading text-xs text-muted">
                        {isMn ? "Нийт 647.09 m²" : "Total 647.09 m²"}
                      </span>
                    </div>
                    <h3 className="mt-2 font-heading text-2xl font-light tracking-[0.08em] text-charcoal">
                      {isMn
                        ? `${activeCommercial.floor}-Р ДАВХАР`
                        : `FLOOR ${activeCommercial.floor}`}
                    </h3>
                    <p className="mt-1 text-xs text-muted">
                      {activeCommercial.note[language]}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 border-b border-beige/70 px-6 py-4 bg-ivory/40">
                    <div>
                      <p className="font-heading text-[10px] uppercase tracking-[0.2em] text-muted">
                        {isMn ? "ДАВХРЫН НИЙТ ТАЛБАЙ" : "FLOOR TOTAL AREA"}
                      </p>
                      <p className="mt-1 font-heading text-2xl font-light text-charcoal">
                        {activeCommercial.totalArea}
                      </p>
                    </div>
                    {activeCommercial.units ? (
                      <div className="border-l border-beige pl-4 space-y-1">
                        {activeCommercial.units.map((u) => (
                          <div
                            key={u.code}
                            className="flex items-center justify-between text-xs"
                          >
                            <span className="font-heading font-medium text-charcoal">
                              {u.code}
                            </span>
                            <span className="text-muted">{u.area}</span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="border-l border-beige pl-4 flex items-center">
                        <p className="text-xs text-muted">
                          {isMn
                            ? "Нэгдсэн задгай төлөвлөлт"
                            : "Undivided open commercial space"}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="relative flex-1 p-5 flex flex-col justify-between gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          images: [
                            {
                              src: activeCommercial.planImage,
                              label: `${activeCommercial.note[language]} (${activeCommercial.totalArea})`,
                            },
                          ],
                          index: 0,
                        })
                      }
                      aria-label={
                        isMn
                          ? "Худалдааны давхрын план зургийг томруулах"
                          : "Enlarge commercial floor plan"
                      }
                      className="group relative aspect-[4/3] w-full overflow-hidden border border-beige/70 bg-soft-white cursor-pointer"
                    >
                      <Image
                        src={activeCommercial.planImage}
                        alt={activeCommercial.note[language]}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center border border-beige bg-soft-white/95 text-charcoal group-hover:border-gold group-hover:text-gold transition-colors">
                        <Maximize2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleInquireUnit("commercial")}
                      className="inline-flex w-full items-center justify-center gap-2 bg-charcoal py-3.5 font-heading text-[11px] font-medium uppercase tracking-[0.2em] text-soft-white transition-colors hover:bg-gold cursor-pointer"
                    >
                      <span>
                        {isMn
                          ? "ХУДАЛДААНЫ ТАЛБАЙ СОНИРХОХ"
                          : "INQUIRE COMMERCIAL SPACE"}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={`residential-${displayedFloor}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="flex h-full flex-col border border-beige bg-soft-white"
                >
                  {/* Residential Header */}
                  <div className="border-t-4 border-t-gold border-b border-beige px-6 py-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-heading text-[10px] font-medium uppercase tracking-[0.24em] text-gold">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        {isMn ? "ОРОН СУУЦНЫ ДАВХАР" : "RESIDENTIAL FLOOR"}
                      </span>
                      <span className="font-heading text-xs text-muted">
                        {isMn ? "4 айл / давхар" : "4 units / floor"}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-heading text-2xl font-light tracking-[0.08em] text-charcoal">
                      {isMn
                        ? `${displayedFloor}-Р ДАВХАР`
                        : `FLOOR ${displayedFloor}`}
                    </h3>
                  </div>

                  {/* 4 Clean Apartment Type Cards (Details open in centered modal on click) */}
                  <div className="flex-1 p-5 flex flex-col justify-start gap-4">
                    <p className="text-xs font-light leading-relaxed text-muted">
                      {isMn
                        ? "Орон сууцны төрөл дээр дарж 3D план зураг, өрөөний интерьер болон төлбөрийн тооцоолуурыг үзнэ үү."
                        : "Select an apartment type to view its interactive 3D floor plan, room interiors, and payment calculator."}
                    </p>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {APARTMENT_TYPES.map((typeId) => {
                        const unit = t.apartments.units[typeId];
                        return (
                          <button
                            key={typeId}
                            type="button"
                            onClick={() => {
                              setSelectedApartmentType(typeId);
                              setModalApartmentType(typeId);
                            }}
                            className="group flex flex-col justify-between border border-beige bg-ivory/60 p-4 text-left transition-all duration-300 hover:-translate-y-1 hover:border-gold hover:bg-charcoal hover:text-soft-white hover:shadow-lg cursor-pointer"
                          >
                            <div>
                              <p className="font-heading text-sm font-semibold tracking-[0.16em] text-charcoal group-hover:text-gold transition-colors">
                                {unit.name}
                              </p>
                              <p className="mt-1.5 font-heading text-lg font-light text-charcoal group-hover:text-soft-white transition-colors">
                                {unit.area}
                              </p>
                              <p className="mt-0.5 text-xs text-muted group-hover:text-beige/80 transition-colors">
                                {unit.rooms}
                              </p>
                            </div>
                            <span className="mt-4 inline-flex items-center gap-1 font-heading text-[10px] font-medium uppercase tracking-[0.18em] text-gold">
                              {isMn ? "ДЭЛГЭРЭНГҮЙ ҮЗЭХ ↗" : "VIEW DETAILS ↗"}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Centered Apartment Details Modal */}
      <AnimatePresence>
        {modalApartmentType && modalUnit && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${modalUnit.name} — ${modalUnit.area}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalApartmentType(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 p-3 sm:p-6 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] sm:max-h-[85vh] w-full max-w-[1050px] flex-col overflow-hidden border border-gold/30 bg-ivory shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-beige bg-charcoal px-5 py-4 text-soft-white sm:px-7">
                <div>
                  <p className="font-heading text-[10px] uppercase tracking-[0.24em] text-gold">
                    {isMn
                      ? `${displayedFloor}-Р ДАВХАР · ОРОН СУУЦНЫ ДЭЛГЭРЭНГҮЙ`
                      : `FLOOR ${displayedFloor} · APARTMENT DETAILS`}
                  </p>
                  <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-heading text-xl font-light tracking-[0.1em] sm:text-2xl">
                      {modalUnit.name}
                    </h3>
                    <span className="font-heading text-sm text-gold">
                      {modalUnit.area}
                    </span>
                    <span className="text-xs text-beige/80">
                      · {modalUnit.rooms}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setModalApartmentType(null)}
                  aria-label={isMn ? "Хаах" : "Close"}
                  className="flex h-9 w-9 items-center justify-center border border-soft-white/25 text-soft-white transition-colors hover:border-gold hover:text-gold cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Scrollable Modal Body */}
              <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6">
                {/* Interactive 3D Floor Plan + Room Selection & Interior Preview */}
                <ApartmentRoomExplorer
                  apartmentType={modalApartmentType}
                  unitName={modalUnit.name}
                  unitArea={modalUnit.area}
                  unitRooms={modalUnit.rooms}
                />

                {/* Down Payment Calculator */}
                <div className="border-t border-beige pt-5 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
                      {isMn
                        ? "УРЬДЧИЛГАА ТӨЛБӨРИЙН ТООЦООЛУУР"
                        : "DOWN PAYMENT CALCULATOR"}
                    </p>
                    <span className="font-heading text-[10px] text-muted">
                      {displayedFloor}F · {modalUnit.name} ({modalUnit.area})
                    </span>
                  </div>

                  {/* Confirmed Window Orientation */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border border-beige bg-soft-white px-3.5 py-2 text-xs">
                    <span className="font-heading text-[10px] uppercase tracking-[0.14em] text-muted">
                      {isMn ? "Цонхны харууц" : "Window Orientation"}
                    </span>
                    <span className="font-heading font-medium text-charcoal">
                      {WINDOW_ORIENTATION[modalApartmentType][language]}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="space-y-3">
                      <div>
                        <label
                          htmlFor="calc-apt-price"
                          className="block font-heading text-[10px] font-medium uppercase tracking-[0.16em] text-charcoal"
                        >
                          {isMn
                            ? "Байрны нийт үнэ (₮)"
                            : "Total Apartment Price (MNT)"}
                        </label>
                        <input
                          id="calc-apt-price"
                          type="text"
                          inputMode="numeric"
                          value={customPriceInput}
                          onChange={(e) => setCustomPriceInput(e.target.value)}
                          placeholder={
                            isMn ? "Жишээ: 250000000" : "e.g. 250000000"
                          }
                          className="mt-1.5 w-full border border-beige bg-soft-white px-3 py-2 text-xs text-charcoal placeholder:text-muted/60 focus:border-gold focus:outline-none"
                        />
                        <p className="mt-1 text-[11px] text-muted">
                          {isMn
                            ? "Үнийн мэдээлэл авах бол борлуулалтын албатай холбогдоно уу."
                            : "Please contact the sales office for official pricing."}
                        </p>
                      </div>

                      <div className="grid grid-cols-4 gap-1.5">
                        {([20, 30, 50, 100] as const).map((pct) => {
                          const active = downPaymentPct === pct;
                          return (
                            <button
                              key={pct}
                              type="button"
                              onClick={() => setDownPaymentPct(pct)}
                              className={`border py-2 font-heading text-xs font-medium transition-colors cursor-pointer ${
                                active
                                  ? "border-gold bg-gold text-soft-white"
                                  : "border-beige bg-soft-white text-charcoal hover:border-gold"
                              }`}
                            >
                              {pct}%
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-col justify-between space-y-2 border border-beige bg-soft-white p-4 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-muted">
                          {isMn ? "Нийт үнэ" : "Total Price"}
                        </span>
                        <span className="font-heading font-medium text-charcoal">
                          {parsedPrice !== null ? formatMnt(parsedPrice) : "—"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted">
                          {isMn
                            ? `Урьдчилгаа (${downPaymentPct}%)`
                            : `Down Payment (${downPaymentPct}%)`}
                        </span>
                        <span className="font-heading font-semibold text-gold">
                          {downPaymentAmount !== null
                            ? formatMnt(downPaymentAmount)
                            : "—"}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-t border-beige pt-2">
                        <span className="text-muted">
                          {isMn ? "Үлдэгдэл төлбөр" : "Remaining Balance"}
                        </span>
                        <span className="font-heading font-medium text-charcoal">
                          {remainingBalance !== null
                            ? formatMnt(remainingBalance)
                            : "—"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer CTA */}
              <div className="flex flex-col gap-2 border-t border-beige bg-soft-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                <p className="text-xs text-muted">
                  {modalUnit.name} · {modalUnit.area} · {modalUnit.rooms}
                </p>
                <button
                  type="button"
                  onClick={() => handleInquireUnit(modalApartmentType)}
                  className="inline-flex items-center justify-center gap-2 bg-gold px-6 py-3 font-heading text-xs font-semibold uppercase tracking-[0.18em] text-soft-white transition-colors hover:bg-charcoal cursor-pointer"
                >
                  <span>{t.apartments.modal.inquireButton}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unified Fullscreen Lightbox (Commercial Plans, 3D Plans & Interior Photos) */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightbox.images[lightbox.index]?.label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal/95 p-4 sm:p-8 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="mb-4 flex w-full max-w-5xl items-center justify-between text-soft-white"
            >
              <div>
                <p className="font-heading text-xs uppercase tracking-[0.2em] text-gold">
                  {lightbox.images[lightbox.index]?.label}
                </p>
                {lightbox.images.length > 1 && (
                  <p className="mt-0.5 text-[11px] text-beige/70">
                    {lightbox.index + 1} / {lightbox.images.length}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label={t.apartments.modal.close}
                className="flex h-10 w-10 items-center justify-center border border-soft-white/25 text-soft-white hover:border-gold hover:text-gold cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-5xl items-center justify-center gap-4"
            >
              {lightbox.images.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightbox((curr) =>
                      curr
                        ? {
                            ...curr,
                            index:
                              (curr.index - 1 + curr.images.length) %
                              curr.images.length,
                          }
                        : null
                    )
                  }
                  aria-label="Previous image"
                  className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center border border-soft-white/25 text-soft-white hover:border-gold hover:text-gold cursor-pointer"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
              )}

              <div className="relative h-[70vh] w-full max-w-4xl">
                <Image
                  src={lightbox.images[lightbox.index].src}
                  alt={lightbox.images[lightbox.index].label}
                  fill
                  sizes="95vw"
                  className="object-contain"
                />
              </div>

              {lightbox.images.length > 1 && (
                <button
                  type="button"
                  onClick={() =>
                    setLightbox((curr) =>
                      curr
                        ? {
                            ...curr,
                            index: (curr.index + 1) % curr.images.length,
                          }
                        : null
                    )
                  }
                  aria-label="Next image"
                  className="hidden sm:flex h-11 w-11 shrink-0 items-center justify-center border border-soft-white/25 text-soft-white hover:border-gold hover:text-gold cursor-pointer"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
