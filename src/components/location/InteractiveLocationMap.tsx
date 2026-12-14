"use client";

import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import type * as maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import {
  Plus,
  Minus,
  Crosshair,
  Maximize2,
  Minimize2,
  Compass,
  Menu,
  X,
  Loader2,
  Layers,
  ChevronUp,
  ChevronDown,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { contactInfo } from "@/data/assets";
import type { NearbyCategoryId, NearbyPlace } from "@/app/api/nearby/route";

const MONTEK_CENTER: [number, number] = [
  contactInfo.coordinates.lng,
  contactInfo.coordinates.lat,
];

const DEFAULT_ZOOM = 15.8;
const DEFAULT_PITCH = 60;
const DEFAULT_BEARING = -20;

const CATEGORY_LIST: Array<{
  id: NearbyCategoryId;
  color: string;
  label: { mn: string; en: string };
}> = [
  {
    id: "shopping",
    color: "#0EA5B7",
    label: { mn: "Худалдааны төв", en: "Shopping" },
  },
  {
    id: "education",
    color: "#EAB308",
    label: { mn: "Улсын сургууль", en: "School" },
  },
  {
    id: "kindergarten",
    color: "#F59E0B",
    label: { mn: "Цэцэрлэг", en: "Kindergarten" },
  },
  {
    id: "hospital",
    color: "#EF4444",
    label: { mn: "Эмнэлэг", en: "Hospital & Clinic" },
  },
  {
    id: "transit",
    color: "#14B8A6",
    label: { mn: "Автобусны буудал", en: "Bus Stop" },
  },
  {
    id: "pharmacy",
    color: "#10B981",
    label: { mn: "Эмийн сан", en: "Pharmacy" },
  },
  {
    id: "bank",
    color: "#3B82F6",
    label: { mn: "Банк, санхүү", en: "Bank & Finance" },
  },
  {
    id: "restaurant",
    color: "#D97736",
    label: { mn: "Ресторан, кафе", en: "Dining & Cafe" },
  },
  {
    id: "hotel",
    color: "#8B5CF6",
    label: { mn: "Зочид буудал", en: "Hotel" },
  },
];

const CATEGORY_COLOR_MAP: Record<NearbyCategoryId, string> = Object.fromEntries(
  CATEGORY_LIST.map((c) => [c.id, c.color])
) as Record<NearbyCategoryId, string>;

function formatDistance(meters: number, isMn: boolean): string {
  if (meters < 1000) return isMn ? `${meters} м` : `${meters} m`;
  return isMn
    ? `${(meters / 1000).toFixed(1)} км`
    : `${(meters / 1000).toFixed(1)} km`;
}

export function InteractiveLocationMap() {
  const { language, t } = useLanguage();
  const isMn = language === "mn";

  const containerRef = useRef<HTMLDivElement>(null);
  const mapWrapperRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const maplibreRef = useRef<typeof maplibregl | null>(null);
  const placeMarkersRef = useRef<Map<string, maplibregl.Marker>>(new Map());
  const activePopupRef = useRef<maplibregl.Popup | null>(null);

  const [mapReady, setMapReady] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);
  const [is3D, setIs3D] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  const [places, setPlaces] = useState<NearbyPlace[]>([]);
  const [placesLoading, setPlacesLoading] = useState(true);
  const [placesUnavailable, setPlacesUnavailable] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<
    NearbyCategoryId[]
  >([]);
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);

  // Fetch verified nearby places from our Photon/OSM API route
  useEffect(() => {
    let cancelled = false;
    setPlacesLoading(true);
    fetch("/api/nearby")
      .then((res) => res.json())
      .then((data: { places?: NearbyPlace[]; status?: string }) => {
        if (cancelled) return;
        if (data.status === "unavailable") {
          setPlacesUnavailable(true);
          setPlaces([]);
        } else {
          setPlacesUnavailable(false);
          setPlaces(data.places ?? []);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setPlacesUnavailable(true);
          setPlaces([]);
        }
      })
      .finally(() => {
        if (!cancelled) setPlacesLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<NearbyCategoryId, number> = {
      shopping: 0,
      education: 0,
      kindergarten: 0,
      hospital: 0,
      transit: 0,
      pharmacy: 0,
      bank: 0,
      restaurant: 0,
      hotel: 0,
    };
    for (const p of places) {
      counts[p.category] += 1;
    }
    return counts;
  }, [places]);

  const filteredPlaces = useMemo(() => {
    if (selectedCategories.length === 0) return places;
    const set = new Set(selectedCategories);
    return places.filter((p) => set.has(p.category));
  }, [places, selectedCategories]);

  const toggleCategory = (catId: NearbyCategoryId) => {
    setSelectedCategories((prev) =>
      prev.includes(catId) ? prev.filter((c) => c !== catId) : [...prev, catId]
    );
  };

  // Initialize MapLibre GL 3D Architectural Map (Positron light warm base + 3D extruded buildings)
  useEffect(() => {
    if (!containerRef.current) return;
    let isMounted = true;
    let mapInstance: maplibregl.Map | null = null;

    const initMap = async () => {
      try {
        const ml = await import("maplibre-gl");
        if (!isMounted || !containerRef.current) return;
        maplibreRef.current = ml;

        const styleUrl =
          process.env.NEXT_PUBLIC_MAP_STYLE_URL ||
          "https://tiles.openfreemap.org/styles/positron";

        const map = new maplibreRef.current.Map({
          container: containerRef.current,
          style: styleUrl,
          center: MONTEK_CENTER,
          zoom: DEFAULT_ZOOM,
          pitch: DEFAULT_PITCH,
          bearing: DEFAULT_BEARING,
          attributionControl: false,
        });

        mapInstance = map;
        mapRef.current = map;

        // Prominent MONTEK APARTMENT dark floating label + gold stem marker
        const markerEl = document.createElement("button");
        markerEl.type = "button";
        markerEl.className = "montek-map-marker";
        markerEl.setAttribute("aria-label", "MONTEK APARTMENT");
        markerEl.innerHTML = `
          <div style="display:flex;flex-direction:column;align-items:center;cursor:pointer;">
            <div style="background:#191A18;color:#FFFFFF;border:1px solid rgba(182,155,114,0.65);border-radius:10px;padding:9px 18px;text-align:center;box-shadow:0 14px 32px rgba(0,0,0,0.35);">
              <div style="font-family:var(--font-montserrat),sans-serif;font-size:11px;font-weight:700;letter-spacing:0.2em;white-space:nowrap;">MONTEK APARTMENT</div>
              <div style="font-family:var(--font-montserrat),sans-serif;font-size:8.5px;font-weight:500;letter-spacing:0.16em;color:#B69B72;margin-top:3px;white-space:nowrap;">
                ${isMn ? "ОРОН СУУЦ · ХУДАЛДАА ҮЙЛЧИЛГЭЭ" : "RESIDENTIAL · COMMERCIAL"}
              </div>
            </div>
            <div style="width:1.5px;height:36px;background:linear-gradient(to bottom, #B69B72, rgba(182,155,114,0.35));"></div>
            <div style="width:14px;height:14px;border-radius:9999px;background:#B69B72;border:2.5px solid #191A18;box-shadow:0 0 0 6px rgba(182,155,114,0.28);"></div>
          </div>
        `;

        const montekPopup = new maplibreRef.current.Popup({
          offset: 34,
          closeButton: true,
          maxWidth: "260px",
        }).setHTML(`
          <div style="font-family:var(--font-inter),sans-serif;padding:4px 2px;">
            <p style="font-family:var(--font-montserrat),sans-serif;font-size:12px;font-weight:600;letter-spacing:0.14em;color:#191A18;margin:0;">MONTEK APARTMENT</p>
            <p style="font-size:11px;color:#6B6A65;margin:4px 0 0 0;line-height:1.45;">
              ${isMn ? "Орон сууц болон худалдаа, үйлчилгээний талбай" : "Residential apartments & commercial spaces"}
            </p>
          </div>
        `);

        new maplibreRef.current.Marker({
          element: markerEl,
          anchor: "bottom",
        })
          .setLngLat(MONTEK_CENTER)
          .setPopup(montekPopup)
          .addTo(map);

        map.on("style.load", () => {
          if (!isMounted) return;
          setMapReady(true);

          try {
            const style = map.getStyle();
            // Warm architectural tint on ground & parks
            for (const layer of style.layers ?? []) {
              if (layer.id === "background") {
                map.setPaintProperty(layer.id, "background-color", "#EDEAE3");
              }
              if (
                layer.type === "fill" &&
                (layer.id.includes("park") || layer.id.includes("landcover"))
              ) {
                try {
                  map.setPaintProperty(layer.id, "fill-color", "#DCE5D2");
                } catch {
                  // Ignore non-matching paint properties
                }
              }
            }

            // Add crisp 3D extruded architectural buildings on top of OpenFreeMap openmaptiles source
            const buildingSource = style.sources?.openmaptiles
              ? "openmaptiles"
              : style.sources?.carto
                ? "carto"
                : null;
            if (buildingSource && !map.getLayer("montek-3d-buildings")) {
              const labelLayerId = (style.layers ?? []).find(
                (l) =>
                  l.type === "symbol" &&
                  l.layout &&
                  "text-field" in l.layout
              )?.id;

              map.addLayer(
                {
                  id: "montek-3d-buildings",
                  source: buildingSource,
                  "source-layer": "building",
                  type: "fill-extrusion",
                  minzoom: 13.5,
                  paint: {
                    "fill-extrusion-color": [
                      "interpolate",
                      ["linear"],
                      ["coalesce", ["get", "render_height"], 15],
                      0,
                      "#F3F0EA",
                      18,
                      "#E6E1D7",
                      45,
                      "#D8D1C4",
                    ],
                    "fill-extrusion-height": [
                      "coalesce",
                      ["get", "render_height"],
                      15,
                    ],
                    "fill-extrusion-base": [
                      "coalesce",
                      ["get", "render_min_height"],
                      0,
                    ],
                    "fill-extrusion-opacity": 0.94,
                    "fill-extrusion-vertical-gradient": true,
                  },
                },
                labelLayerId
              );
            }
          } catch {
            // Keep 2D basemap visible if 3D extrusion layer cannot be added
          }
        });

        map.on("load", () => {
          if (isMounted) setMapReady(true);
        });
      } catch {
        if (isMounted) setMapFailed(true);
      }
    };

    initMap();
    const markers = placeMarkersRef.current;

    return () => {
      isMounted = false;
      markers.forEach((m) => m.remove());
      markers.clear();
      if (mapInstance) {
        mapInstance.remove();
      }
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const focusPlace = useCallback(
    (place: NearbyPlace) => {
      setSelectedPlaceId(place.id);
      const map = mapRef.current;
      const ml = maplibreRef.current;
      if (!map || !ml) return;

      if (activePopupRef.current) {
        activePopupRef.current.remove();
      }

      const catObj = CATEGORY_LIST.find((c) => c.id === place.category);
      const catLabel = catObj ? catObj.label[language] : place.category;

      const popup = new ml.Popup({
        offset: 16,
        closeButton: true,
        maxWidth: "240px",
      })
        .setLngLat([place.lng, place.lat])
        .setHTML(
          `
          <div style="font-family:var(--font-inter),sans-serif;padding:2px;">
            <p style="font-family:var(--font-montserrat),sans-serif;font-size:11px;font-weight:600;color:#191A18;margin:0;">${place.name}</p>
            <p style="font-size:10px;color:#B69B72;text-transform:uppercase;letter-spacing:0.12em;margin:3px 0 0 0;">${catLabel}</p>
            <p style="font-size:11px;color:#6B6A65;margin:4px 0 0 0;">${formatDistance(place.distanceMeters, language === "mn")}</p>
          </div>
        `
        )
        .addTo(map);

      activePopupRef.current = popup;

      map.flyTo({
        center: [place.lng, place.lat],
        zoom: 17,
        pitch: is3D ? DEFAULT_PITCH : 0,
        duration: 900,
        essential: true,
      });

      setMobileSheetOpen(false);
    },
    [is3D, language]
  );

  // Sync nearby place markers on the map (top 5 closest get dark floating pill labels like the reference, rest get colored category dots)
  useEffect(() => {
    const map = mapRef.current;
    const ml = maplibreRef.current;
    if (!map || !ml || !mapReady) return;

    placeMarkersRef.current.forEach((marker) => marker.remove());
    placeMarkersRef.current.clear();

    filteredPlaces.forEach((place, idx) => {
      const isSelected = place.id === selectedPlaceId;
      const dotColor = CATEGORY_COLOR_MAP[place.category] ?? "#B69B72";
      const showPillLabel = isSelected || idx < 4;

      const el = document.createElement("button");
      el.type = "button";
      el.setAttribute("aria-label", place.name);
      el.style.cursor = "pointer";

      if (showPillLabel) {
        const shortName =
          place.name.length > 26
            ? `${place.name.slice(0, 24)}…`
            : place.name;
        el.innerHTML = `
          <div style="display:flex;flex-direction:column;align-items:center;">
            <div style="background:${isSelected ? "#B69B72" : "rgba(25,26,24,0.92)"};color:#FFFFFF;border-radius:6px;padding:4px 10px;font-family:var(--font-inter),sans-serif;font-size:10.5px;font-weight:500;white-space:nowrap;box-shadow:0 6px 16px rgba(0,0,0,0.28);border:1px solid ${isSelected ? "#FFFFFF" : "rgba(255,255,255,0.12)"};">
              ${shortName}
            </div>
            <div style="width:1px;height:10px;background:rgba(25,26,24,0.5);"></div>
            <div style="width:7px;height:7px;border-radius:9999px;background:${dotColor};border:1.5px solid #FFFFFF;"></div>
          </div>
        `;
      } else {
        el.style.width = "10px";
        el.style.height = "10px";
        el.style.borderRadius = "9999px";
        el.style.backgroundColor = dotColor;
        el.style.border = "2px solid #FFFFFF";
        el.style.boxShadow = "0 2px 6px rgba(0,0,0,0.3)";
      }

      el.addEventListener("click", () => {
        focusPlace(place);
      });

      const marker = new ml.Marker({
        element: el,
        anchor: showPillLabel ? "bottom" : "center",
      })
        .setLngLat([place.lng, place.lat])
        .addTo(map);

      placeMarkersRef.current.set(place.id, marker);
    });
  }, [filteredPlaces, selectedPlaceId, mapReady, focusPlace]);

  const handleZoomIn = () => mapRef.current?.zoomIn({ duration: 300 });
  const handleZoomOut = () => mapRef.current?.zoomOut({ duration: 300 });

  const handleResetToMontek = () => {
    setSelectedPlaceId(null);
    if (activePopupRef.current) {
      activePopupRef.current.remove();
    }
    mapRef.current?.flyTo({
      center: MONTEK_CENTER,
      zoom: DEFAULT_ZOOM,
      pitch: is3D ? DEFAULT_PITCH : 0,
      bearing: DEFAULT_BEARING,
      duration: 900,
      essential: true,
    });
  };

  const handleToggle3D = () => {
    const next = !is3D;
    setIs3D(next);
    mapRef.current?.easeTo({
      pitch: next ? DEFAULT_PITCH : 0,
      bearing: next ? DEFAULT_BEARING : 0,
      duration: 600,
    });
  };

  const handleResetNorth = () => {
    mapRef.current?.easeTo({
      bearing: 0,
      duration: 500,
    });
  };

  const handleToggleFullscreen = () => {
    const el = mapWrapperRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  if (mapFailed) {
    const mapSrc = `https://maps.google.com/maps?q=${contactInfo.coordinates.lat},${contactInfo.coordinates.lng}&z=15&output=embed`;
    return (
      <div className="relative h-[680px] w-full bg-ivory">
        <iframe
          title={t.location.mapTitle}
          src={mapSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
          allowFullScreen
        />
      </div>
    );
  }

  const sidebarContent = (
    <div className="flex h-full flex-col">
      {/* Header & Description */}
      <div className="px-5 pt-5 pb-4">
        <h2 className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-gold">
          {isMn ? "БАЙРШИЛ" : "LOCATION"}
        </h2>
        <p className="mt-2.5 text-xs leading-relaxed text-soft-white/80">
          {isMn
            ? "MONTEK APARTMENT нь Улаанбаатар хотын Сүхбаатар дүүргийн 11-р хороо, Элистэйн гудамжинд байрлана. Сүхбаатарын талбайгаас ойролцоогоор 1.8 км."
            : "MONTEK APARTMENT is located on Elistein Street, 11th Khoroo, Sukhbaatar District, Ulaanbaatar — approximately 1.8 km from Sukhbaatar Square."}
        </p>
      </div>

      {/* Nearby Places Header */}
      <div className="flex items-center justify-between px-5 pb-2.5 text-[10px] font-heading font-medium uppercase tracking-[0.2em] text-beige/60">
        <span>{isMn ? "ОЙРЛОЦООХ ОБЪЕКТ" : "NEARBY PLACES"}</span>
        <span>{isMn ? "ЗАЙ" : "DIST"}</span>
      </div>

      {/* Scrollable List (MONTEK pinned first + verified nearby places) */}
      <div className="flex-1 overflow-y-auto px-3.5 pb-3 space-y-1.5">
        {/* Pinned MONTEK APARTMENT Row */}
        <button
          type="button"
          onClick={handleResetToMontek}
          className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
            selectedPlaceId === null
              ? "border-gold/70 bg-gold/15"
              : "border-soft-white/10 bg-soft-white/5 hover:border-gold/40"
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold font-heading text-xs font-bold text-charcoal">
              M
            </span>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-soft-white">
                MONTEK APARTMENT
              </p>
              <p className="truncate text-[10px] text-beige/70">
                {isMn ? "Энэ байршил" : "Project location"}
              </p>
            </div>
          </div>
          <span className="shrink-0 font-heading text-xs text-beige/85">
            {isMn ? "0 м" : "0 m"}
          </span>
        </button>

        {placesLoading ? (
          <div className="flex items-center gap-2 px-3 py-6 text-xs text-beige/70">
            <Loader2 className="h-4 w-4 animate-spin text-gold" />
            <span>
              {isMn ? "Ачааллаж байна..." : "Loading verified places..."}
            </span>
          </div>
        ) : placesUnavailable ? (
          <p className="px-3 py-4 text-xs leading-relaxed text-beige/65">
            {isMn
              ? "Ойролцоох объектын мэдээллийг одоогоор ачаалах боломжгүй байна."
              : "Nearby place data is temporarily unavailable."}
          </p>
        ) : filteredPlaces.length === 0 ? (
          <p className="px-3 py-4 text-xs leading-relaxed text-beige/65">
            {isMn
              ? "Сонгосон ангилалд баталгаажсан объект олдсонгүй."
              : "No verified places found for the selected category."}
          </p>
        ) : (
          filteredPlaces.map((place) => {
            const active = place.id === selectedPlaceId;
            const catObj = CATEGORY_LIST.find((c) => c.id === place.category);
            const dotColor = CATEGORY_COLOR_MAP[place.category] ?? "#B69B72";
            return (
              <button
                key={place.id}
                type="button"
                onClick={() => focusPlace(place)}
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer ${
                  active
                    ? "bg-soft-white/15 text-soft-white"
                    : "hover:bg-soft-white/8 text-soft-white/85"
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-soft-white/15 bg-soft-white/5">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: dotColor }}
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-medium">{place.name}</p>
                    <p className="truncate text-[10px] text-beige/60">
                      {catObj ? catObj.label[language] : place.category}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 font-heading text-[11px] text-beige/80">
                  {formatDistance(place.distanceMeters, isMn)}
                </span>
              </button>
            );
          })
        )}
      </div>

      {/* Bottom Category Filter Chips */}
      <div className="border-t border-soft-white/10 px-4 pt-3.5 pb-4">
        <p className="mb-2.5 font-heading text-[10px] font-medium uppercase tracking-[0.2em] text-beige/60">
          {isMn ? "ҮЙЛЧИЛГЭЭ ХАРУУЛАХ" : "SHOW SERVICES"}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORY_LIST.map((cat) => {
            const active = selectedCategories.includes(cat.id);
            const count = categoryCounts[cat.id];
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => toggleCategory(cat.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] transition-colors cursor-pointer ${
                  active
                    ? "border-gold bg-gold text-charcoal font-medium"
                    : "border-soft-white/15 bg-soft-white/5 text-beige/85 hover:border-gold/60"
                }`}
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{
                    backgroundColor: active ? "#191A18" : cat.color,
                  }}
                />
                <span>{cat.label[language]}</span>
                {!placesLoading && (
                  <span
                    className={`text-[9.5px] ${
                      active ? "text-charcoal/80" : "text-beige/55"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div
      ref={mapWrapperRef}
      className="relative h-[82vh] min-h-[560px] lg:h-[calc(100vh-64px)] lg:min-h-[680px] w-full overflow-hidden bg-[#EDEAE3]"
    >
      {/* MapLibre 3D Canvas */}
      <div ref={containerRef} className="h-full w-full" />

      {/* Initial Loading Indicator */}
      {!mapReady && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#EDEAE3]/80 text-charcoal">
          <div className="flex items-center gap-3 font-heading text-xs uppercase tracking-[0.2em]">
            <Loader2 className="h-4 w-4 animate-spin text-gold" />
            <span>
              {isMn ? "3D Газрын зураг ачааллаж байна..." : "Loading 3D Map..."}
            </span>
          </div>
        </div>
      )}

      {/* Desktop Top-Left Toggle Pill ("ОРЧНЫ МЭДЭЭЛЭЛ") */}
      <button
        type="button"
        onClick={() => setSidebarOpen((prev) => !prev)}
        className="hidden lg:inline-flex items-center gap-2.5 absolute top-5 left-5 z-20 rounded-full border border-soft-white/15 bg-charcoal/90 px-4 py-2.5 font-heading text-[11px] font-medium uppercase tracking-[0.18em] text-soft-white backdrop-blur-md shadow-lg transition-colors hover:border-gold cursor-pointer"
      >
        {sidebarOpen ? (
          <X className="h-3.5 w-3.5 text-gold" />
        ) : (
          <Menu className="h-3.5 w-3.5 text-gold" />
        )}
        <span>{isMn ? "ОРЧНЫ МЭДЭЭЛЭЛ" : "AREA INFO"}</span>
      </button>

      {/* Desktop Floating Left Translucent Dark Sidebar */}
      {sidebarOpen && (
        <aside
          aria-label={isMn ? "Байршлын мэдээлэл" : "Location information"}
          className="hidden lg:flex absolute top-[72px] bottom-5 left-5 z-20 w-[345px] flex-col rounded-2xl border border-soft-white/12 bg-charcoal/92 text-soft-white backdrop-blur-md shadow-2xl overflow-hidden"
        >
          {sidebarContent}
        </aside>
      )}

      {/* Desktop Bottom-Left Circular Orientation & 3D/2D Controls */}
      <div
        className={`hidden lg:flex items-center gap-2 absolute bottom-5 z-20 transition-all duration-300 ${
          sidebarOpen ? "left-[380px]" : "left-5"
        }`}
      >
        <button
          type="button"
          onClick={handleResetNorth}
          aria-label={isMn ? "Хойд зүг тэгшлэх" : "Reset orientation"}
          title={isMn ? "Хойд зүг тэгшлэх" : "Reset orientation"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-soft-white/15 bg-charcoal/90 text-soft-white backdrop-blur-md shadow-lg transition-colors hover:border-gold hover:text-gold cursor-pointer"
        >
          <Compass className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={handleToggle3D}
          aria-label={is3D ? "Switch to 2D" : "Switch to 3D"}
          title={is3D ? "2D" : "3D"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-soft-white/15 bg-charcoal/90 font-heading text-[11px] font-semibold text-soft-white backdrop-blur-md shadow-lg transition-colors hover:border-gold hover:text-gold cursor-pointer"
        >
          {is3D ? "2D" : "3D"}
        </button>
      </div>

      {/* Top-Right Fullscreen Circular Button */}
      <button
        type="button"
        onClick={handleToggleFullscreen}
        aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
        title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
        className="absolute top-5 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-soft-white/15 bg-charcoal/90 text-soft-white backdrop-blur-md shadow-lg transition-colors hover:border-gold hover:text-gold cursor-pointer"
      >
        {isFullscreen ? (
          <Minimize2 className="h-4 w-4" />
        ) : (
          <Maximize2 className="h-4 w-4" />
        )}
      </button>

      {/* Bottom-Right Circular Zoom & Return-to-MONTEK Controls */}
      <div
        role="group"
        aria-label={isMn ? "Газрын зургийн удирдлага" : "Map controls"}
        className="absolute bottom-24 lg:bottom-5 right-5 z-20 flex flex-col gap-2"
      >
        <button
          type="button"
          onClick={handleZoomIn}
          aria-label={isMn ? "Томруулах" : "Zoom in"}
          title={isMn ? "Томруулах" : "Zoom in"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-soft-white/15 bg-charcoal/90 text-soft-white backdrop-blur-md shadow-lg transition-colors hover:border-gold hover:text-gold cursor-pointer"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          aria-label={isMn ? "Жижигрүүлэх" : "Zoom out"}
          title={isMn ? "Жижигрүүлэх" : "Zoom out"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-soft-white/15 bg-charcoal/90 text-soft-white backdrop-blur-md shadow-lg transition-colors hover:border-gold hover:text-gold cursor-pointer"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={handleResetToMontek}
          aria-label={isMn ? "MONTEK руу буцах" : "Return to MONTEK"}
          title={isMn ? "MONTEK руу буцах" : "Return to MONTEK"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/70 bg-charcoal/95 text-gold backdrop-blur-md shadow-lg transition-colors hover:bg-gold hover:text-charcoal cursor-pointer"
        >
          <Crosshair className="h-4 w-4" />
        </button>
      </div>

      {/* Mobile Collapsible Bottom Sheet */}
      <div className="lg:hidden absolute inset-x-3 bottom-3 z-20 flex flex-col rounded-2xl border border-soft-white/15 bg-charcoal/94 text-soft-white backdrop-blur-md shadow-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => setMobileSheetOpen((prev) => !prev)}
          className="flex w-full items-center justify-between px-4 py-3.5 text-left cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            <Layers className="h-4 w-4 text-gold" aria-hidden="true" />
            <div>
              <p className="font-heading text-xs font-medium uppercase tracking-[0.18em] text-soft-white">
                {isMn ? "БАЙРШИЛ & ОЙРЛОЦООХ ОБЪЕКТ" : "LOCATION & NEARBY"}
              </p>
              <p className="text-[11px] text-beige/75">
                {t.location.distanceValue}
              </p>
            </div>
          </div>
          {mobileSheetOpen ? (
            <ChevronDown className="h-5 w-5 text-gold" />
          ) : (
            <ChevronUp className="h-5 w-5 text-gold" />
          )}
        </button>

        {mobileSheetOpen && (
          <div className="max-h-[55vh] overflow-y-auto border-t border-soft-white/10">
            {sidebarContent}
          </div>
        )}
      </div>
    </div>
  );
}
