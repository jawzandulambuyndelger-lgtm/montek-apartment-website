import { NextResponse } from "next/server";

export type NearbyCategoryId =
  | "shopping"
  | "education"
  | "kindergarten"
  | "hospital"
  | "transit"
  | "pharmacy"
  | "bank"
  | "restaurant"
  | "hotel";

export interface NearbyPlace {
  id: string;
  name: string;
  category: NearbyCategoryId;
  lat: number;
  lng: number;
  distanceMeters: number;
}

const MONTEK_LAT = 47.9315;
const MONTEK_LNG = 106.9185;
const MAX_DISTANCE_METERS = 2000;

function haversineMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

interface PhotonFeature {
  geometry?: {
    coordinates?: [number, number];
  };
  properties?: {
    osm_id?: number;
    name?: string;
    osm_value?: string;
    osm_key?: string;
  };
}

const CATEGORY_PRIORITY: Record<NearbyCategoryId, number> = {
  shopping: 1,
  education: 2,
  kindergarten: 3,
  hospital: 4,
  transit: 5,
  pharmacy: 6,
  bank: 7,
  restaurant: 8,
  hotel: 9,
};

const CATEGORY_QUERIES: Array<{
  category: NearbyCategoryId;
  query: string;
  allowedValues: ReadonlySet<string>;
}> = [
  {
    category: "shopping",
    query: "Go To Market",
    allowedValues: new Set([
      "supermarket",
      "mall",
      "convenience",
      "department_store",
      "marketplace",
      "yes",
      "commercial",
      "retail",
    ]),
  },
  {
    category: "shopping",
    query: "supermarket",
    allowedValues: new Set([
      "supermarket",
      "mall",
      "convenience",
      "department_store",
      "marketplace",
    ]),
  },
  {
    category: "education",
    query: "school",
    allowedValues: new Set(["school", "university", "college"]),
  },
  {
    category: "kindergarten",
    query: "kindergarten",
    allowedValues: new Set(["kindergarten", "childcare"]),
  },
  {
    category: "hospital",
    query: "hospital",
    allowedValues: new Set(["hospital", "clinic", "doctors", "dentist"]),
  },
  {
    category: "transit",
    query: "bus stop",
    allowedValues: new Set(["bus_stop", "bus_station", "platform", "station"]),
  },
  {
    category: "pharmacy",
    query: "pharmacy",
    allowedValues: new Set(["pharmacy"]),
  },
  {
    category: "bank",
    query: "bank",
    allowedValues: new Set(["bank", "atm"]),
  },
  {
    category: "restaurant",
    query: "restaurant",
    allowedValues: new Set(["restaurant", "cafe", "fast_food", "bar", "pub"]),
  },
  {
    category: "hotel",
    query: "hotel",
    allowedValues: new Set(["hotel", "guest_house", "hostel", "motel"]),
  },
];

export async function GET() {
  try {
    const results = await Promise.allSettled(
      CATEGORY_QUERIES.map(async ({ category, query, allowedValues }) => {
        const url = `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&lat=${MONTEK_LAT}&lon=${MONTEK_LNG}&limit=10`;
        const res = await fetch(url, {
          headers: { "User-Agent": "MontekApartmentWebsite/1.0" },
          next: { revalidate: 3600 },
        });
        if (!res.ok) return [] as NearbyPlace[];

        const data = (await res.json()) as { features?: PhotonFeature[] };
        const matched: NearbyPlace[] = [];

        for (const f of data.features ?? []) {
          const coords = f.geometry?.coordinates;
          const props = f.properties;
          if (!coords || !props?.name) continue;

          const osmVal = (props.osm_value ?? "").toLowerCase();
          if (osmVal && !allowedValues.has(osmVal)) continue;

          const [lng, lat] = coords;
          const distanceMeters = haversineMeters(
            MONTEK_LAT,
            MONTEK_LNG,
            lat,
            lng
          );
          if (distanceMeters > MAX_DISTANCE_METERS) continue;

          matched.push({
            id: `${category}-${props.osm_id ?? `${lat}-${lng}`}`,
            name: props.name.trim(),
            category,
            lat,
            lng,
            distanceMeters,
          });
        }
        return matched;
      })
    );

    const seen = new Set<string>();
    const places: NearbyPlace[] = [];

    for (const r of results) {
      if (r.status !== "fulfilled") continue;
      for (const place of r.value) {
        const key = `${place.category}:${place.name.toLowerCase()}`;
        if (seen.has(key)) continue;
        seen.add(key);
        places.push(place);
      }
    }

    places.sort((a, b) => {
      const aIsGoTo = a.name.toLowerCase().includes("go to market") ? 0 : 1;
      const bIsGoTo = b.name.toLowerCase().includes("go to market") ? 0 : 1;
      if (aIsGoTo !== bIsGoTo) return aIsGoTo - bIsGoTo;

      const prioDiff =
        CATEGORY_PRIORITY[a.category] - CATEGORY_PRIORITY[b.category];
      if (prioDiff !== 0) return prioDiff;

      return a.distanceMeters - b.distanceMeters;
    });

    return NextResponse.json(
      { places: places.slice(0, 45), status: "ok" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { places: [], status: "unavailable" },
      { status: 200 }
    );
  }
}
