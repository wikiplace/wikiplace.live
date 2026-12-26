/** The `wplace-location` field kind: a link to a place on Wplace's map, as Share in the game copies it. */
import type { FieldKind } from "@svartz/theme-wiki/page-types";

export interface Place {
  readonly lat: number;
  readonly lng: number;
  readonly zoom: number;
}

/** The place a link names, and the link itself. */
export interface WplaceLocation extends Place {
  readonly href: string;
}

export interface LocationSettings {
  /** Whether the page plays the place's timelapse, from its `started` to its `finished`, or its `timelapse` link. */
  readonly timelapse: boolean;
}

/** The zoom the game opens a link without one at. */
const DEFAULT_ZOOM = 14.5;

/** `text` as a web address. Not `URL.parse`, which Safari 16 lacks. */
export function readAddress(text: string): URL | undefined {
  try {
    return new URL(text.trim());
  } catch {
    return undefined;
  }
}

/** The place in a link's `lat`, `lng` and `zoom`, which the game and the museum both use. */
export function readPlace(query: URLSearchParams): Place | undefined {
  const number = (key: string) => {
    const text = query.get(key)?.trim();
    return text ? Number(text) : NaN;
  };
  const [lat, lng, zoom] = [number("lat"), number("lng"), number("zoom")];
  if (!(Math.abs(lat) <= 90 && Math.abs(lng) <= 180)) return undefined;
  return { lat, lng, zoom: zoom >= 0 && zoom <= 24 ? zoom : DEFAULT_ZOOM };
}

const location: FieldKind<WplaceLocation, LocationSettings> = {
  name: "wplace-location",
  settings: ({ timelapse = false }) =>
    typeof timelapse === "boolean" ? { ok: true, value: { timelapse } } : { ok: false, problem: "`timelapse` must be true or false" },
  describe: () => "A link to a place in Wplace, copied with Share in the game",
  parse(raw) {
    const link = readAddress(String(raw));
    if (link?.origin !== "https://wplace.live") return { ok: false, problem: `expected a link that starts with https://wplace.live, got "${raw}"` };
    const place = readPlace(link.searchParams);
    if (!place) return { ok: false, problem: `expected a link to a place, which Share in the game copies, got "${raw}"` };
    return { ok: true, value: { ...place, href: link.href } };
  },
  text: ({ lat, lng }) => `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
};

export default location;
