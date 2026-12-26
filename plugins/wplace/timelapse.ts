/**
 * What an artwork's page plays from Wplace Museum, whose links name a view (`lat`, `lng`, `zoom`) and a stretch of time
 * from `t` to `end`. Anyone may have written the page, so its links are only read, and every address is built anew.
 */
import { readAddress, readPlace, type Place } from "./location.ts";

const MUSEUM = "https://wplace.museum";
/** The museum's pages that a link can play: its map, and its player for other sites. */
const PLAYABLE = ["/", "/embed"];
/** The first moment the museum has, from Wplace Daily Archives. */
const ARCHIVE_START = Date.parse("2025-08-09T22:00Z");
const DAY_MS = 86_400_000;
/** The keys of a museum link that hold for any dates: how long it plays, and whether over the street map. */
const ANY_DATES = ["duration", "street"];
/** Those that say when it plays, and at what speed, which suits only the time it was picked for. */
const OWN_DATES = ["t", "end", "span", "speed"];
/**
 * How large a map a link's zoom was chosen on, in CSS pixels: a common browser window for the game and the museum, and
 * the size the museum gives its player on other sites.
 */
const WINDOW = { width: 1280, height: 720 };
const EMBED = { width: 640, height: 316 };
/** The controls below the player's map. */
const CONTROLS = 44;

export interface Timelapse {
  readonly place: Place;
  /** The size of the map `place` was seen on. */
  readonly seenOn: { readonly width: number; readonly height: number };
  /** When and how it plays, in the museum's own words. */
  readonly playback: Readonly<Record<string, string>>;
  /** Whether it goes on until today. */
  readonly ongoing: boolean;
}

const moment = (ms: number) => `${new Date(ms).toISOString().slice(0, 16)}Z`;

/** `value` as a link to something the museum can play, or `undefined`. */
function readMuseumLink(value: unknown): URL | undefined {
  const link = readAddress(String(value));
  const museum = link?.origin === MUSEUM || link?.origin === "https://www.wplace.museum";
  return museum && PLAYABLE.includes(link.pathname) ? link : undefined;
}

/** The days `started` to `finished`, or to today, as far as the museum has them. */
function pageDates(started: unknown, finished: unknown): Pick<Timelapse, "playback" | "ongoing"> | undefined {
  if (typeof started !== "string") return undefined;
  const start = Math.max(Date.parse(started), ARCHIVE_START);
  // The whole last day counts.
  const end = typeof finished === "string" ? Date.parse(finished) + DAY_MS : undefined;
  if (start >= (end ?? Date.now())) return undefined;
  return { playback: { t: moment(start), ...(end !== undefined && { end: moment(end) }) }, ongoing: end === undefined };
}

/**
 * The timelapse of an artwork at `where`, from the page's `fields`: a museum link in `timelapse` says what to play, and
 * the page fills in the place or the dates it leaves out. A link from the museum's map names one moment, which the
 * page's dates replace too. `undefined` when there's nothing to play.
 */
export function timelapseOf(where: Place, fields: ReadonlyMap<string, unknown>): Timelapse | undefined {
  const dates = pageDates(fields.get("started"), fields.get("finished"));
  const link = readMuseumLink(fields.get("timelapse"));
  if (!link) return dates && { place: where, seenOn: WINDOW, ...dates };
  const query = link.searchParams;
  const place = readPlace(query);
  const named = (keys: readonly string[]) => Object.fromEntries(keys.flatMap((key) => (query.has(key) ? [[key, query.get(key)!]] : [])));
  const ownDates = query.has("t") && (query.has("end") || query.has("span"));
  const time = !ownDates && dates ? dates : { playback: named(OWN_DATES), ongoing: false };
  return {
    place: place ?? where,
    seenOn: place && link.pathname === "/embed" ? EMBED : WINDOW,
    playback: { ...named(ANY_DATES), ...time.playback },
    ongoing: time.ongoing,
  };
}

const address = (path: string, { lat, lng, zoom }: Place, playback: Timelapse["playback"]) =>
  `${MUSEUM}${path}?${new URLSearchParams({ lat: String(lat), lng: String(lng), zoom: String(Number(zoom.toFixed(2))), ...playback })}`;

/** The museum's page of `timelapse`. */
export const museumPage = ({ place, playback }: Timelapse): string => address("/", place, playback);

/** The museum's player of `timelapse` for a frame `width` × `height` CSS pixels, zoomed out to show all its link did. */
export function playerPage({ place, seenOn, playback, ongoing }: Timelapse, width: number, height: number): string {
  const shrink = Math.min(1, width / seenOn.width, (height - CONTROLS) / seenOn.height);
  const zoom = Math.max(0, place.zoom + Math.log2(shrink));
  return address("/embed", { ...place, zoom }, { ...playback, ...(ongoing && { end: moment(Date.now()) }) });
}

/** Whether the museum is up and would play `timelapse`: a frame can't tell its page that it failed to load. */
export const canPlay = (timelapse: Timelapse): Promise<boolean> =>
  fetch(`${MUSEUM}/oembed?${new URLSearchParams({ url: museumPage(timelapse) })}`, { cache: "no-store" }).then(({ ok }) => ok, () => false);
