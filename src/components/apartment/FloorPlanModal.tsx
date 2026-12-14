"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  X,
  ArrowRight,
  ImageOff,
} from "lucide-react";
import type { ApartmentTypeId } from "@/data/translations";
import { apartmentRoomHotspots, projectAssets } from "@/data/assets";
import { useLanguage } from "@/context/LanguageContext";
import { FloorPlanSchematic } from "./FloorPlanSchematic";

interface FloorPlanModalProps {
  activeTypeId: ApartmentTypeId | null;
  onClose: () => void;
  onInquire: (typeId: ApartmentTypeId) => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 2.5;
const ZOOM_STEP = 0.25;

export function FloorPlanModal({
  activeTypeId,
  onClose,
  onInquire,
}: FloorPlanModalProps) {
  const { language, t } = useLanguage();
  const [zoom, setZoom] = useState(1);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [enlargedPhotoSrc, setEnlargedPhotoSrc] = useState<string | null>(null);
  const [enlargedPhotoLabel, setEnlargedPhotoLabel] = useState<string>("");

  const hotspots = activeTypeId ? apartmentRoomHotspots[activeTypeId] : [];
  const activeRoom =
    hotspots.find((r) => r.id === selectedRoomId) ?? hotspots[0] ?? null;

  useEffect(() => {
    setZoom(1);
    setEnlargedPhotoSrc(null);
    if (activeTypeId) {
      const firstRoom = apartmentRoomHotspots[activeTypeId]?.[0];
      setSelectedRoomId(firstRoom ? firstRoom.id : null);
    } else {
      setSelectedRoomId(null);
    }
  }, [activeTypeId]);

  useEffect(() => {
    if (!activeTypeId) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (enlargedPhotoSrc) {
          setEnlargedPhotoSrc(null);
        } else {
          onClose();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeTypeId, enlargedPhotoSrc, onClose]);

  const handleZoomIn = () =>
    setZoom((prev) => Math.min(MAX_ZOOM, Number((prev + ZOOM_STEP).toFixed(2))));
  const handleZoomOut = () =>
    setZoom((prev) => Math.max(MIN_ZOOM, Number((prev - ZOOM_STEP).toFixed(2))));
  const handleResetZoom = () => setZoom(1);

  const unit = activeTypeId ? t.apartments.units[activeTypeId] : null;
  const asset = activeTypeId ? projectAssets.floorPlans[activeTypeId] : null;

  return (
    <AnimatePresence>
      {activeTypeId && unit && asset && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="floor-plan-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/85 p-3 sm:p-6 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden border border-beige bg-ivory shadow-2xl"
          >
            {/* Modal Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-beige bg-soft-white px-5 py-4 sm:px-8">
              <div>
                <p className="font-heading text-[10px] font-medium uppercase tracking-[0.26em] text-gold">
                  {t.apartments.modal.titleSuffix}
                </p>
                <h3
                  id="floor-plan-modal-title"
                  className="mt-1 font-heading text-lg sm:text-2xl font-medium tracking-[0.12em] text-charcoal"
                >
                  {unit.name} — {unit.area} · {unit.rooms}
                </h3>
              </div>

              {/* Zoom, Fullscreen & Close Controls */}
              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={handleZoomOut}
                  disabled={zoom <= MIN_ZOOM}
                  aria-label={t.apartments.modal.zoomOut}
                  title={t.apartments.modal.zoomOut}
                  className="flex h-9 w-9 items-center justify-center border border-beige bg-soft-white text-charcoal transition-colors hover:border-charcoal disabled:opacity-40 cursor-pointer"
                >
                  <ZoomOut className="h-4 w-4" />
                </button>
                <span className="min-w-[3rem] text-center font-heading text-xs text-muted">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  type="button"
                  onClick={handleZoomIn}
                  disabled={zoom >= MAX_ZOOM}
                  aria-label={t.apartments.modal.zoomIn}
                  title={t.apartments.modal.zoomIn}
                  className="flex h-9 w-9 items-center justify-center border border-beige bg-soft-white text-charcoal transition-colors hover:border-charcoal disabled:opacity-40 cursor-pointer"
                >
                  <ZoomIn className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleResetZoom}
                  disabled={zoom === 1}
                  aria-label={t.apartments.modal.resetZoom}
                  title={t.apartments.modal.resetZoom}
                  className="flex h-9 w-9 items-center justify-center border border-beige bg-soft-white text-charcoal transition-colors hover:border-charcoal disabled:opacity-40 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                {asset.src && (
                  <button
                    type="button"
                    onClick={() => {
                      setEnlargedPhotoSrc(asset.src);
                      setEnlargedPhotoLabel(`${unit.name} — ${unit.area}`);
                    }}
                    aria-label={t.apartments.modal.fullscreen}
                    title={t.apartments.modal.fullscreen}
                    className="flex h-9 w-9 items-center justify-center border border-beige bg-soft-white text-charcoal transition-colors hover:border-gold hover:text-gold cursor-pointer"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label={t.apartments.modal.close}
                  title={t.apartments.modal.close}
                  className="ml-1 flex h-9 w-9 items-center justify-center border border-charcoal bg-charcoal text-soft-white transition-colors hover:bg-gold hover:border-gold cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Split Content: Left = Interactive Floor Plan with Room Hotspots, Right = Selected Room Photo */}
            <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
              {/* Left: Zoomable Floor Plan with Clickable Room Hotspots */}
              <div className="lg:col-span-7 overflow-auto bg-soft-white p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-beige flex flex-col items-center justify-center">
                <div className="w-full max-w-2xl overflow-hidden">
                  <div
                    style={{
                      transform: `scale(${zoom})`,
                      transformOrigin: "center center",
                    }}
                    className="relative aspect-[4/3] w-full transition-transform duration-200 ease-out"
                  >
                    {asset.src ? (
                      <Image
                        src={asset.src}
                        alt={asset.alt[language]}
                        fill
                        sizes="(max-width: 1024px) 95vw, 55vw"
                        className="object-contain"
                      />
                    ) : (
                      <FloorPlanSchematic typeId={activeTypeId} />
                    )}

                    {/* Clickable Room Hotspots */}
                    {hotspots.map((room) => {
                      const isSelected = activeRoom?.id === room.id;
                      return (
                        <button
                          key={room.id}
                          type="button"
                          onClick={() => setSelectedRoomId(room.id)}
                          aria-label={room.label[language]}
                          aria-pressed={isSelected}
                          style={{
                            left: `${room.x}%`,
                            top: `${room.y}%`,
                          }}
                          className={`group/pin absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-heading font-medium uppercase tracking-[0.12em] shadow-md transition-all duration-200 cursor-pointer ${
                            isSelected
                              ? "z-20 border-gold bg-gold text-soft-white scale-105"
                              : "z-10 border-soft-white/90 bg-charcoal/85 text-soft-white hover:bg-gold hover:border-gold"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isSelected ? "bg-soft-white" : "bg-gold"
                            }`}
                          />
                          <span className="whitespace-nowrap">
                            {room.label[language]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Room Switcher Pills (especially helpful on mobile) */}
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  {hotspots.map((room) => {
                    const isSelected = activeRoom?.id === room.id;
                    return (
                      <button
                        key={room.id}
                        type="button"
                        onClick={() => setSelectedRoomId(room.id)}
                        className={`border px-3 py-1.5 font-heading text-[10px] font-medium uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                          isSelected
                            ? "border-charcoal bg-charcoal text-soft-white"
                            : "border-beige bg-ivory text-charcoal hover:border-gold"
                        }`}
                      >
                        {room.label[language]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Selected Room Interior Photograph */}
              <div className="lg:col-span-5 flex flex-col justify-between bg-ivory p-5 sm:p-6">
                <div>
                  <p className="font-heading text-[10px] font-medium uppercase tracking-[0.24em] text-gold">
                    {t.apartments.modal.selectedRoomLabel}
                  </p>
                  <h4 className="mt-1 font-heading text-xl font-light tracking-[0.06em] text-charcoal">
                    {activeRoom ? activeRoom.label[language] : ""}
                  </h4>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeRoom?.id ?? "none"}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="mt-4"
                    >
                      {activeRoom?.photo ? (
                        <button
                          type="button"
                          onClick={() => {
                            setEnlargedPhotoSrc(activeRoom.photo);
                            setEnlargedPhotoLabel(
                              `${unit.name} · ${activeRoom.label[language]}`
                            );
                          }}
                          aria-label={`${t.apartments.modal.enlargePhoto}: ${activeRoom.label[language]}`}
                          className="group relative block aspect-[4/3] w-full overflow-hidden border border-beige bg-charcoal cursor-pointer"
                        >
                          <Image
                            src={activeRoom.photo}
                            alt={`${unit.name} — ${activeRoom.label[language]}`}
                            fill
                            sizes="(max-width: 1024px) 95vw, 38vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <span className="absolute right-3 bottom-3 flex items-center gap-1.5 bg-charcoal/85 px-3 py-1.5 font-heading text-[10px] uppercase tracking-[0.16em] text-soft-white backdrop-blur-sm group-hover:bg-gold transition-colors">
                            <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                            {t.apartments.modal.enlargePhoto}
                          </span>
                        </button>
                      ) : (
                        <div className="flex aspect-[4/3] w-full flex-col items-center justify-center border border-beige bg-soft-white p-6 text-center">
                          <ImageOff
                            className="h-7 w-7 text-beige"
                            aria-hidden="true"
                          />
                          <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted">
                            {t.apartments.modal.roomPhotoUnavailable}
                          </p>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <p className="mt-5 text-xs leading-relaxed text-muted">
                  {t.apartments.modal.clickRoomHint}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="flex flex-col gap-3 border-t border-beige bg-soft-white px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div className="flex items-center gap-6 text-xs text-muted">
                <span>
                  <strong className="font-heading uppercase tracking-wider text-charcoal">
                    {t.apartments.modal.area}:
                  </strong>{" "}
                  {unit.area}
                </span>
                <span>
                  <strong className="font-heading uppercase tracking-wider text-charcoal">
                    {t.apartments.modal.rooms}:
                  </strong>{" "}
                  {unit.rooms}
                </span>
              </div>
              <button
                type="button"
                onClick={() => onInquire(activeTypeId)}
                className="inline-flex shrink-0 items-center justify-center gap-2.5 bg-gold px-6 py-3.5 font-heading text-xs font-medium uppercase tracking-[0.2em] text-soft-white transition-colors hover:bg-gold-dark cursor-pointer"
              >
                <span>{t.apartments.modal.inquireButton}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Enlarged Room / Plan Fullscreen Overlay */}
          <AnimatePresence>
            {enlargedPhotoSrc && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(e) => {
                  e.stopPropagation();
                  setEnlargedPhotoSrc(null);
                }}
                className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-charcoal/95 p-4 sm:p-8"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="mb-4 flex w-full max-w-5xl items-center justify-between text-soft-white"
                >
                  <p className="font-heading text-xs uppercase tracking-[0.22em] text-gold">
                    {enlargedPhotoLabel}
                  </p>
                  <button
                    type="button"
                    onClick={() => setEnlargedPhotoSrc(null)}
                    aria-label={t.apartments.modal.close}
                    className="flex h-10 w-10 items-center justify-center border border-soft-white/25 text-soft-white hover:border-gold hover:text-gold cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative h-[75vh] w-full max-w-5xl"
                >
                  <Image
                    src={enlargedPhotoSrc}
                    alt={enlargedPhotoLabel}
                    fill
                    sizes="95vw"
                    className="object-contain"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
