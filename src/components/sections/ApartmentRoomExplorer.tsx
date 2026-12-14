"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ZoomIn, ZoomOut, RotateCcw, Maximize2, X } from "lucide-react";
import type { ApartmentTypeId } from "@/data/translations";
import {
  apartmentRoomHotspots,
  projectAssets,
  type RoomHotspot,
} from "@/data/assets";
import { useLanguage } from "@/context/LanguageContext";

interface ApartmentRoomExplorerProps {
  apartmentType: ApartmentTypeId;
  unitName: string;
  unitArea: string;
  unitRooms: string;
}

export function ApartmentRoomExplorer({
  apartmentType,
  unitName,
  unitArea,
  unitRooms,
}: ApartmentRoomExplorerProps) {
  const { language } = useLanguage();
  const isMn = language === "mn";

  const hotspots = apartmentRoomHotspots[apartmentType] ?? [];
  const planAsset = projectAssets.floorPlans[apartmentType];

  const [selectedRoomId, setSelectedRoomId] = useState<string>(
    hotspots[0]?.id ?? "living-room"
  );
  const [hoveredRoomId, setHoveredRoomId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [fullscreenOpen, setFullscreenOpen] = useState<boolean>(false);

  // Reset selected room and zoom whenever apartment type changes
  useEffect(() => {
    const first = apartmentRoomHotspots[apartmentType]?.[0];
    setSelectedRoomId(first?.id ?? "living-room");
    setHoveredRoomId(null);
    setZoom(1);
    setFullscreenOpen(false);
  }, [apartmentType]);

  // ESC to close fullscreen lightbox
  useEffect(() => {
    if (!fullscreenOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFullscreenOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [fullscreenOpen]);

  const activeRoom: RoomHotspot | undefined =
    hotspots.find((r) => r.id === selectedRoomId) ?? hotspots[0];

  const handleSelectRoom = (roomId: string) => {
    setSelectedRoomId(roomId);
    setZoom(1);
  };

  return (
    <div className="space-y-3">
      {/* Room selector pills for quick mobile & keyboard access */}
      <div className="flex flex-wrap gap-1.5">
        {hotspots.map((room) => {
          const isSelected = activeRoom?.id === room.id;
          return (
            <button
              key={room.id}
              type="button"
              onClick={() => handleSelectRoom(room.id)}
              onMouseEnter={() => setHoveredRoomId(room.id)}
              onMouseLeave={() => setHoveredRoomId(null)}
              className={`border px-2.5 py-1 font-heading text-[10px] uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                isSelected
                  ? "border-gold bg-gold text-soft-white"
                  : "border-beige bg-soft-white text-charcoal hover:border-gold hover:text-gold"
              }`}
            >
              {room.label[language]}
            </button>
          );
        })}
      </div>

      {/* Responsive Split: Left = Interactive 3D Floor Plan, Right = Large Room Interior Preview */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {/* Left: Interactive 3D Floor Plan with Normalized Room Hotspots */}
        <div className="relative overflow-hidden border border-beige bg-soft-white">
          <div className="relative aspect-[4/3] w-full">
            {planAsset.src && (
              <Image
                src={planAsset.src}
                alt={planAsset.alt[language]}
                fill
                sizes="(max-width: 768px) 100vw, 24vw"
                className="object-contain p-1.5 select-none"
              />
            )}

            {/* Normalized Percentage Room Hotspots */}
            {hotspots.map((room) => {
              const isSelected = activeRoom?.id === room.id;
              const isHovered = hoveredRoomId === room.id;
              const highlighted = isSelected || isHovered;

              return (
                <button
                  key={room.id}
                  type="button"
                  onClick={() => handleSelectRoom(room.id)}
                  onMouseEnter={() => setHoveredRoomId(room.id)}
                  onMouseLeave={() => setHoveredRoomId(null)}
                  style={{ left: `${room.x}%`, top: `${room.y}%` }}
                  aria-label={room.label[language]}
                  aria-pressed={isSelected}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer focus:outline-none"
                >
                  {/* Champagne-gold room area highlight ring */}
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 ${
                      highlighted
                        ? "scale-110 border-gold bg-gold/30 shadow-[0_0_14px_rgba(191,163,115,0.55)]"
                        : "border-gold/70 bg-charcoal/55 hover:border-gold hover:bg-gold/25"
                    }`}
                  >
                    <span
                      className={`h-2.5 w-2.5 rounded-full transition-colors ${
                        isSelected ? "bg-soft-white" : "bg-gold"
                      }`}
                    />
                  </span>

                  {/* Room Name Label on Hover or Selection */}
                  <span
                    className={`pointer-events-none absolute left-1/2 bottom-full mb-1.5 -translate-x-1/2 whitespace-nowrap border border-gold/60 bg-charcoal/95 px-2 py-0.5 font-heading text-[9px] uppercase tracking-[0.14em] text-soft-white shadow-md transition-opacity duration-200 ${
                      highlighted ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                    }`}
                  >
                    {room.label[language]}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="border-t border-beige bg-ivory/70 px-2.5 py-1.5 text-[10px] text-muted">
            {isMn
              ? "Өрөөний цэг дээр дарж интерьер зургийг үзнэ үү."
              : "Click a room hotspot to view its interior photo."}
          </div>
        </div>

        {/* Right: Selected Room Name + Large Interior Photo Preview */}
        <div className="flex flex-col border border-beige bg-soft-white">
          <div className="flex items-center justify-between border-b border-beige px-3 py-2">
            <div>
              <p className="font-heading text-[9px] uppercase tracking-[0.2em] text-gold">
                {isMn ? "СОНГОСОН ӨРӨӨ" : "SELECTED ROOM"}
              </p>
              <p className="font-heading text-xs font-medium text-charcoal">
                {activeRoom?.label[language] ?? "—"}
              </p>
            </div>

            {activeRoom?.photo && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.min(2.2, +(z + 0.3).toFixed(1)))}
                  aria-label={isMn ? "Томруулах" : "Zoom in"}
                  className="flex h-6 w-6 items-center justify-center border border-beige text-charcoal hover:border-gold hover:text-gold cursor-pointer"
                >
                  <ZoomIn className="h-3 w-3" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoom((z) => Math.max(1, +(z - 0.3).toFixed(1)))}
                  aria-label={isMn ? "Жижигрүүлэх" : "Zoom out"}
                  className="flex h-6 w-6 items-center justify-center border border-beige text-charcoal hover:border-gold hover:text-gold cursor-pointer"
                >
                  <ZoomOut className="h-3 w-3" />
                </button>
                {zoom > 1 && (
                  <button
                    type="button"
                    onClick={() => setZoom(1)}
                    aria-label={isMn ? "Анхны хэмжээ" : "Reset zoom"}
                    className="flex h-6 w-6 items-center justify-center border border-beige text-charcoal hover:border-gold hover:text-gold cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setFullscreenOpen(true)}
                  aria-label={isMn ? "Бүтэн дэлгэц" : "Fullscreen"}
                  className="flex h-6 w-6 items-center justify-center border border-beige text-charcoal hover:border-gold hover:text-gold cursor-pointer"
                >
                  <Maximize2 className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>

          <div className="relative flex-1 min-h-[210px] overflow-hidden bg-charcoal">
            <AnimatePresence mode="wait">
              {activeRoom?.photo ? (
                <motion.button
                  key={`${apartmentType}-${activeRoom.id}`}
                  type="button"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.28, ease: "easeOut" }}
                  onClick={() => setFullscreenOpen(true)}
                  aria-label={`${unitName} — ${activeRoom.label[language]}`}
                  className="relative block h-full w-full min-h-[210px] overflow-hidden cursor-zoom-in"
                >
                  <Image
                    src={activeRoom.photo}
                    alt={`${unitName} — ${activeRoom.label[language]}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 24vw"
                    style={{ transform: `scale(${zoom})` }}
                    className="object-cover transition-transform duration-300"
                  />
                </motion.button>
              ) : (
                <motion.div
                  key={`${apartmentType}-${activeRoom?.id ?? "empty"}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="flex h-full min-h-[210px] items-center justify-center bg-ivory p-5 text-center"
                >
                  <p className="text-xs font-light leading-relaxed text-muted">
                    {isMn
                      ? "Энэ өрөөний интерьер зураг одоогоор байхгүй байна."
                      : "An interior photograph for this room is not yet available."}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {fullscreenOpen && activeRoom?.photo && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${unitName} — ${activeRoom.label[language]}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setFullscreenOpen(false)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-charcoal/95 p-4 sm:p-8 backdrop-blur-sm"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="mb-4 flex w-full max-w-5xl items-center justify-between text-soft-white"
            >
              <div>
                <p className="font-heading text-xs uppercase tracking-[0.2em] text-gold">
                  {unitName} · {unitArea} · {unitRooms}
                </p>
                <p className="mt-0.5 text-sm text-soft-white/90">
                  {activeRoom.label[language]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFullscreenOpen(false)}
                aria-label={isMn ? "Хаах" : "Close"}
                className="flex h-10 w-10 items-center justify-center border border-soft-white/25 text-soft-white hover:border-gold hover:text-gold cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative h-[75vh] w-full max-w-5xl overflow-hidden border border-soft-white/15 bg-charcoal"
            >
              <Image
                src={activeRoom.photo}
                alt={`${unitName} — ${activeRoom.label[language]}`}
                fill
                sizes="95vw"
                className="object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
