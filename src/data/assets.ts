import type { ApartmentTypeId } from "./translations";

export interface AssetSlot {
  id: string;
  src: string | null;
  aspectRatio: string;
  alt: {
    mn: string;
    en: string;
  };
  caption: {
    mn: string;
    en: string;
  };
  code: string;
}

export interface RoomHotspot {
  id: string;
  label: {
    mn: string;
    en: string;
  };
  /** Normalized percentage position on the apartment floor plan image (0-100). */
  x: number;
  y: number;
  /** Official interior photograph path, or null if unavailable. */
  photo: string | null;
}

export interface CommercialFloorData {
  floor: 1 | 2 | 3;
  planImage: string;
  totalArea: string;
  accentColor: string;
  accentBg: string;
  accentBorder: string;
  units?: Array<{
    code: string;
    area: string;
  }>;
  note: {
    mn: string;
    en: string;
  };
}

export const commercialFloors: Record<1 | 2 | 3, CommercialFloorData> = {
  1: {
    floor: 1,
    planImage: "/images/commercial/floor-01/plan.jpg",
    totalArea: "163.03 m²",
    accentColor: "#D97736",
    accentBg: "rgba(217, 119, 54, 0.34)",
    accentBorder: "rgba(217, 119, 54, 0.95)",
    units: [
      { code: "Unit A", area: "121.5 m²" },
      { code: "Unit B", area: "41.53 m²" },
    ],
    note: {
      mn: "1-р давхар — Худалдаа, үйлчилгээний талбай (Unit A ба Unit B)",
      en: "Floor 1 — Commercial & Service Space (Unit A & Unit B)",
    },
  },
  2: {
    floor: 2,
    planImage: "/images/commercial/floor-02/plan.jpg",
    totalArea: "242.03 m²",
    accentColor: "#0EA5B7",
    accentBg: "rgba(14, 165, 183, 0.34)",
    accentBorder: "rgba(14, 165, 183, 0.95)",
    note: {
      mn: "2-р давхар — Худалдаа, үйлчилгээний задгай талбай",
      en: "Floor 2 — Undivided Commercial & Service Space",
    },
  },
  3: {
    floor: 3,
    planImage: "/images/commercial/floor-03/plan.jpg",
    totalArea: "242.03 m²",
    accentColor: "#7C5CBF",
    accentBg: "rgba(124, 92, 191, 0.34)",
    accentBorder: "rgba(124, 92, 191, 0.95)",
    note: {
      mn: "3-р давхар — Худалдаа, үйлчилгээний задгай талбай",
      en: "Floor 3 — Undivided Commercial & Service Space",
    },
  },
};

export const apartmentRoomHotspots: Record<ApartmentTypeId, RoomHotspot[]> = {
  "type-a": [
    {
      id: "living-room",
      label: { mn: "Зочны өрөө", en: "Living Room" },
      x: 61,
      y: 58,
      photo: "/images/apartments/type-a/living-room.jpg",
    },
    {
      id: "kitchen",
      label: { mn: "Гал тогоо", en: "Kitchen" },
      x: 64,
      y: 17,
      photo: "/images/apartments/type-a/kitchen.jpg",
    },
    {
      id: "bedroom",
      label: { mn: "Унтлагын өрөө", en: "Bedroom" },
      x: 26,
      y: 49,
      photo: "/images/apartments/type-a/bedroom.jpg",
    },
    {
      id: "bathroom",
      label: { mn: "Ариун цэврийн өрөө", en: "Bathroom" },
      x: 41,
      y: 10,
      photo: "/images/apartments/type-a/bathroom.jpg",
    },
    {
      id: "balcony",
      label: { mn: "Тагт", en: "Balcony" },
      x: 47,
      y: 86,
      photo: null,
    },
  ],
  "type-b": [
    {
      id: "living-room",
      label: { mn: "Зочны өрөө", en: "Living Room" },
      x: 71,
      y: 44,
      photo: "/images/apartments/type-b/living-room.jpg",
    },
    {
      id: "kitchen",
      label: { mn: "Гал тогоо", en: "Kitchen" },
      x: 69,
      y: 74,
      photo: "/images/apartments/type-b/kitchen.jpg",
    },
    {
      id: "bedroom",
      label: { mn: "Унтлагын өрөө", en: "Bedroom" },
      x: 45,
      y: 36,
      photo: "/images/apartments/type-b/bedroom.jpg",
    },
    {
      id: "bathroom",
      label: { mn: "Ариун цэврийн өрөө", en: "Bathroom" },
      x: 42,
      y: 58,
      photo: "/images/apartments/type-b/bathroom.jpg",
    },
    {
      id: "balcony",
      label: { mn: "Тагт", en: "Balcony" },
      x: 72,
      y: 12,
      photo: null,
    },
  ],
  "type-c": [
    {
      id: "living-room",
      label: { mn: "Зочны өрөө", en: "Living Room" },
      x: 24,
      y: 65,
      photo: "/images/apartments/type-c/living-room.jpg",
    },
    {
      id: "kitchen",
      label: { mn: "Гал тогоо", en: "Kitchen" },
      x: 19,
      y: 31,
      photo: "/images/apartments/type-c/kitchen.jpg",
    },
    {
      id: "bedroom-1",
      label: { mn: "Унтлагын өрөө 1", en: "Bedroom 1" },
      x: 49,
      y: 51,
      photo: "/images/apartments/type-c/bedroom-1.jpg",
    },
    {
      id: "bedroom-2",
      label: { mn: "Унтлагын өрөө 2", en: "Bedroom 2" },
      x: 70,
      y: 42,
      photo: "/images/apartments/type-c/bedroom-2.jpg",
    },
    {
      id: "bathroom",
      label: { mn: "Ариун цэврийн өрөө", en: "Bathroom" },
      x: 39,
      y: 14,
      photo: "/images/apartments/type-c/bathroom.jpg",
    },
    {
      id: "balcony",
      label: { mn: "Тагт", en: "Balcony" },
      x: 78,
      y: 65,
      photo: "/images/apartments/type-c/balcony.jpg",
    },
  ],
  "type-d": [
    {
      id: "living-room",
      label: { mn: "Зочны өрөө", en: "Living Room" },
      x: 34,
      y: 36,
      photo: "/images/apartments/type-d/living-room.jpg",
    },
    {
      id: "kitchen",
      label: { mn: "Гал тогоо", en: "Kitchen" },
      x: 59,
      y: 31,
      photo: "/images/apartments/type-d/kitchen.jpg",
    },
    {
      id: "bedroom",
      label: { mn: "Унтлагын өрөө", en: "Bedroom" },
      x: 83,
      y: 41,
      photo: "/images/apartments/type-d/bedroom.jpg",
    },
    {
      id: "bathroom",
      label: { mn: "Ариун цэврийн өрөө", en: "Bathroom" },
      x: 74,
      y: 73,
      photo: "/images/apartments/type-d/bathroom.jpg",
    },
    {
      id: "balcony",
      label: { mn: "Тагт", en: "Balcony" },
      x: 8,
      y: 38,
      photo: null,
    },
  ],
};

export const projectAssets = {
  hero: {
    id: "hero-architecture",
    src: "/images/hero-montek.png",
    aspectRatio: "16/9",
    alt: {
      mn: "Montek Apartment барилгын ерөнхий харагдац",
      en: "Montek Apartment architectural exterior view",
    },
    caption: {
      mn: "MONTEK APARTMENT · 16 ДАВХАР ОРОН СУУЦ",
      en: "MONTEK APARTMENT · 16-FLOOR RESIDENCE",
    },
    code: "FIG. 00 / HERO",
  } satisfies AssetSlot,

  buildingExterior: {
    id: "building-exterior-interactive",
    src: "/images/building/montek-exterior.png",
    aspectRatio: "16/9",
    alt: {
      mn: "Montek Apartment — 16 давхар барилгын интерактив сонголт",
      en: "Montek Apartment — 16-floor interactive building exterior",
    },
    caption: {
      mn: "1–3 ДАВХАР ХУДАЛДАА · 4–15 ДАВХАР ОРОН СУУЦ",
      en: "FLOORS 1–3 COMMERCIAL · FLOORS 4–15 RESIDENCES",
    },
    code: "BLDG / 16 FLOORS",
  } satisfies AssetSlot,

  projectIntro: {
    id: "project-introduction",
    src: "/images/building/montek-exterior.png",
    aspectRatio: "4/5",
    alt: {
      mn: "Montek Apartment — Сүхбаатар дүүрэг, 11-р хороо",
      en: "Montek Apartment — Sukhbaatar District, 11th Khoroo",
    },
    caption: {
      mn: "Сүхбаатар дүүрэг, 11-р хороо · Элистэйн гудамж",
      en: "Sukhbaatar District, 11th Khoroo · Elistein Street",
    },
    code: "FIG. 01 / FACADE",
  } satisfies AssetSlot,

  architecture: {
    primary: {
      id: "architecture-primary",
      src: "/images/building/montek-exterior.png",
      aspectRatio: "16/10",
      alt: {
        mn: "Montek Apartment архитектурын ерөнхий төлөвлөлт",
        en: "Montek Apartment architectural composition",
      },
      caption: {
        mn: "16 давхар · 1 блок · 48 айл",
        en: "16 Floors · 1 Block · 48 Residences",
      },
      code: "FIG. 02 / ELEVATION",
    } satisfies AssetSlot,
    secondary: {
      id: "architecture-secondary",
      src: "/images/commercial/floor-01/plan.jpg",
      aspectRatio: "4/3",
      alt: {
        mn: "Доод давхрын худалдаа, үйлчилгээний орон зай",
        en: "Lower-floor commercial and service spaces",
      },
      caption: {
        mn: "1–3 давхар · 647.09 m² худалдаа, үйлчилгээний талбай",
        en: "Floors 1–3 · 647.09 m² Commercial & Service Spaces",
      },
      code: "FIG. 03 / COMMERCIAL",
    } satisfies AssetSlot,
  },

  floorPlans: {
    "type-a": {
      id: "floor-plan-type-a",
      src: "/images/apartments/type-a/plan.jpg",
      aspectRatio: "4/3",
      alt: {
        mn: "Type A — 56.2 m², 2 өрөө план зураг",
        en: "Type A — 56.2 m², 2 Rooms floor plan",
      },
      caption: {
        mn: "TYPE A · 56.2 m² · 2 ӨРӨӨ",
        en: "TYPE A · 56.2 m² · 2 ROOMS",
      },
      code: "PLAN A / 56.2 M²",
    },
    "type-b": {
      id: "floor-plan-type-b",
      src: "/images/apartments/type-b/plan.jpg",
      aspectRatio: "4/3",
      alt: {
        mn: "Type B — 66.5 m², 2 өрөө план зураг",
        en: "Type B — 66.5 m², 2 Rooms floor plan",
      },
      caption: {
        mn: "TYPE B · 66.5 m² · 2 ӨРӨӨ",
        en: "TYPE B · 66.5 m² · 2 ROOMS",
      },
      code: "PLAN B / 66.5 M²",
    },
    "type-c": {
      id: "floor-plan-type-c",
      src: "/images/apartments/type-c/plan.jpg",
      aspectRatio: "4/3",
      alt: {
        mn: "Type C — 79.9 m², 3 өрөө план зураг",
        en: "Type C — 79.9 m², 3 Rooms floor plan",
      },
      caption: {
        mn: "TYPE C · 79.9 m² · 3 ӨРӨӨ",
        en: "TYPE C · 79.9 m² · 3 ROOMS",
      },
      code: "PLAN C / 79.9 M²",
    },
    "type-d": {
      id: "floor-plan-type-d",
      src: "/images/apartments/type-d/plan.jpg",
      aspectRatio: "4/3",
      alt: {
        mn: "Type D — 54.2 m², 2 өрөө план зураг",
        en: "Type D — 54.2 m², 2 Rooms floor plan",
      },
      caption: {
        mn: "TYPE D · 54.2 m² · 2 ӨРӨӨ",
        en: "TYPE D · 54.2 m² · 2 ROOMS",
      },
      code: "PLAN D / 54.2 M²",
    },
  } satisfies Record<ApartmentTypeId, AssetSlot>,
};

export const contactInfo = {
  phones: [
    { display: "+976 9038-0333", href: "tel:+97690380333" },
    { display: "+976 9035-0333", href: "tel:+97690350333" },
  ],
  coordinates: {
    lat: 47.9315,
    lng: 106.9185,
  },
};
