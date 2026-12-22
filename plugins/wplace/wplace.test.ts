import assert from "node:assert/strict";
import { describe, it } from "node:test";
import location, { type WplaceLocation } from "./location.ts";
import { canPlay, museumPage, playerPage, timelapseOf } from "./timelapse.ts";

const settings = { timelapse: true };
const read = (raw: unknown) => location.parse(raw, settings);
/** The place Share copied on the Pacific Map. */
const PACIFIC = "https://wplace.live/?lat=45.12172729484473&lng=-160.909541015625&zoom=10.61";
const parsed = read(PACIFIC);
const where = (parsed.ok ? parsed.value : undefined) as WplaceLocation;

describe("a wplace-location", () => {
  it("reads the link Share copies, and any other the game opens at a place", () => {
    assert.deepEqual(parsed, { ok: true, value: { lat: 45.12172729484473, lng: -160.909541015625, zoom: 10.61, href: PACIFIC } });
    assert.equal(location.text!(where), "45.1217, -160.9095");
    // From the address bar, in another language, with everything the game may add; and pasted with a space, without a zoom.
    for (const [link, zoom] of [
      ["https://wplace.live/pt-br?lat=-23.55&lng=-46.63&zoom=15&season=0&opaque=1&select=1", 15],
      [" https://wplace.live/?lng=-46.63&lat=-23.55 ", 14.5],
      ["https://wplace.live/?lat=-23.55&lng=-46.63&zoom=99", 14.5],
    ] as const) {
      const place = read(link);
      assert.deepEqual(place.ok && { ...place.value, href: undefined }, { lat: -23.55, lng: -46.63, zoom, href: undefined }, link);
    }
  });

  it("refuses everything else, saying what it expected", () => {
    const problems = {
      "a link that starts with https://wplace.live": [
        "Paris", "javascript:alert(1)", "https://wplace.live.evil.test/?lat=1&lng=2", "https://wplace.live@evil.test/?lat=1&lng=2",
        "https://evil.test/?https://wplace.live/?lat=1&lng=2", "http://wplace.live/?lat=1&lng=2", "https://wplace.museum/?lat=1&lng=2", 42, ["a"], { lat: 1 },
      ],
      "a link to a place": ["https://wplace.live/", "https://wplace.live/?lat=1", "https://wplace.live/?lat=&lng=", "https://wplace.live/?lat=91&lng=2", "https://wplace.live/?lat=1&lng=east"],
    };
    for (const [expected, values] of Object.entries(problems)) {
      for (const value of values) {
        const result = read(value);
        assert.ok(!result.ok && result.problem.startsWith(`expected ${expected}`), JSON.stringify(value));
      }
    }
  });
});

describe("an artwork's timelapse", () => {
  const plays = (fields: Record<string, unknown>) => {
    const timelapse = timelapseOf(where, new Map(Object.entries(fields)));
    return timelapse && Object.fromEntries(new URL(playerPage(timelapse, 1280, 764)).searchParams);
  };
  const view = { lat: "45.12172729484473", lng: "-160.909541015625", zoom: "10.61" };

  it("plays from the day it was started to the end of the day it was finished", () => {
    assert.deepEqual(plays({ started: "2026-09-01", finished: "2026-09-14" }), { ...view, t: "2026-09-01T00:00Z", end: "2026-09-15T00:00Z" });
  });

  it("plays up to now while it isn't finished, and links to its start", (t) => {
    t.mock.timers.enable({ apis: ["Date"], now: Date.parse("2026-12-22T09:30:12Z") });
    assert.deepEqual(plays({ started: "2026-01-01" }), { ...view, t: "2026-01-01T00:00Z", end: "2026-12-22T09:30Z" });
    const timelapse = timelapseOf(where, new Map([["started", "2026-01-01"]]))!;
    assert.equal(museumPage(timelapse), "https://wplace.museum/?lat=45.12172729484473&lng=-160.909541015625&zoom=10.61&t=2026-01-01T00%3A00Z");
  });

  it("starts where the museum's archive does, and isn't there before that, without a start, or for a start still to come", () => {
    assert.deepEqual(plays({ started: "2025-07-25", finished: "2025-08-20" }), { ...view, t: "2025-08-09T22:00Z", end: "2025-08-21T00:00Z" });
    for (const fields of [{}, { finished: "2026-09-14" }, { started: "2025-07-25", finished: "2025-08-08" }, { started: "2999-01-01" }, { started: "2026-09-14", finished: "2026-09-01" }]) {
      assert.equal(plays(fields), undefined, JSON.stringify(fields));
    }
  });

  it("plays what a museum link says instead, with the page's place or dates where it names none", () => {
    const dates = { started: "2026-09-01", finished: "2026-09-14" };
    assert.deepEqual(plays({ ...dates, timelapse: "https://wplace.museum/embed?lat=1&lng=2&zoom=13&t=2026-10-01T00:00Z&end=2026-10-02T00:00Z&speed=1h&street=false" }), {
      lat: "1", lng: "2", zoom: "13", t: "2026-10-01T00:00Z", end: "2026-10-02T00:00Z", speed: "1h", street: "false",
    });
    // The museum leaves the time out of a link copied at its newest moment.
    assert.deepEqual(plays({ ...dates, timelapse: "https://www.wplace.museum/?lat=1&lng=2&zoom=13" }), { lat: "1", lng: "2", zoom: "13", t: "2026-09-01T00:00Z", end: "2026-09-15T00:00Z" });
    // And its map names one moment, which alone would play only the day before it, at the speed somebody looked around.
    const moment = "https://wplace.museum/?lat=1&lng=2&zoom=13&t=2026-09-10T12:00Z&speed=1d";
    assert.deepEqual(plays({ ...dates, timelapse: moment }), { lat: "1", lng: "2", zoom: "13", t: "2026-09-01T00:00Z", end: "2026-09-15T00:00Z" });
    assert.deepEqual(plays({ timelapse: moment }), { lat: "1", lng: "2", zoom: "13", speed: "1d", t: "2026-09-10T12:00Z" });
    assert.deepEqual(plays({ timelapse: "https://wplace.museum/?t=2026-10-01T00:00Z&span=3d" }), { ...view, t: "2026-10-01T00:00Z", span: "3d" });
    assert.deepEqual(plays({ ...dates, timelapse: "https://wplace.museum/embed?lat=1&lng=2&zoom=13&duration=15s" }), {
      lat: "1", lng: "2", zoom: "13", duration: "15s", t: "2026-09-01T00:00Z", end: "2026-09-15T00:00Z",
    });
  });

  it("takes no other site's link for a timelapse, and nothing from a link ends up in the address unescaped", () => {
    const span = plays({ started: "2026-09-01", finished: "2026-09-14" });
    for (const timelapse of ["https://wplace.museum.evil.test/embed?lat=1&lng=2", "https://wplace.museum@evil.test/embed", "http://wplace.museum/embed?lat=1&lng=2", "javascript:alert(1)", "https://wplace.museum/about?lat=1&lng=2"]) {
      assert.deepEqual(plays({ started: "2026-09-01", finished: "2026-09-14", timelapse }), span, timelapse);
      assert.equal(plays({ timelapse }), undefined, timelapse);
    }
    const hostile = timelapseOf(where, new Map([["timelapse", `https://wplace.museum/embed?t=%22%3E%3Cscript%3E%26lat=9&next=https://evil.test#x`]]))!;
    assert.equal(playerPage(hostile, 1280, 764), "https://wplace.museum/embed?lat=45.12172729484473&lng=-160.909541015625&zoom=10.61&t=%22%3E%3Cscript%3E%26lat%3D9");
  });

  it("zooms out to show in a small player what its link showed in a window, or in the museum's own player", () => {
    const zoom = (fields: Record<string, string>, width: number, height: number) =>
      Number(new URL(playerPage(timelapseOf(where, new Map(Object.entries(fields)))!, width, height)).searchParams.get("zoom"));
    const started = { started: "2026-01-01" };
    assert.deepEqual([zoom(started, 1280, 764), zoom(started, 2560, 1528), zoom(started, 320, 320)], [10.61, 10.61, 8.61]);
    const [page, player] = ["", "embed"].map((path) => ({ timelapse: `https://wplace.museum/${path}?lat=1&lng=2&zoom=12` }));
    assert.deepEqual([zoom(page!, 320, 320), zoom(player!, 320, 320)], [10, 11]);
  });

  it("knows whether the museum would play it, whatever is wrong there", async (t) => {
    const timelapse = timelapseOf(where, new Map([["started", "2026-01-01"]]))!;
    const answers = [async () => new Response("{}"), async () => new Response("", { status: 503 }), async () => { throw new TypeError("Failed to fetch"); }];
    const results = [];
    for (const answer of answers) {
      t.mock.method(globalThis, "fetch", answer);
      results.push(await canPlay(timelapse));
    }
    assert.deepEqual(results, [true, false, false]);
  });
});
