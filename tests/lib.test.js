import { afterEach, describe, expect, it, vi } from "vitest";
import { cumulativeSplits, demoSearchUrl, formatMinSec } from "../src/lib/format";
import { STORAGE_KEYS, lsGet, lsSet } from "../src/lib/storage";
import { sketchMarkup, sketchSvg } from "../src/lib/sketch";

describe("format", () => {
  it("formatMinSec", () => {
    expect(formatMinSec(352)).toBe("5:52");
    expect(formatMinSec(3510)).toBe("58:30");
    expect(formatMinSec(65)).toBe("1:05");
    expect(formatMinSec(0)).toBe("0:00");
  });

  it("cumulativeSplits keeps a running total", () => {
    expect(cumulativeSplits([360, 352, 345])).toEqual([
      { km: 1, split: 360, elapsed: 360 },
      { km: 2, split: 352, elapsed: 712 },
      { km: 3, split: 345, elapsed: 1057 },
    ]);
  });

  it("demoSearchUrl drops alternative names after a slash", () => {
    // Same URL as the original page (the double space is harmless to YouTube search).
    expect(demoSearchUrl("Hip thrust / glute bridge")).toBe("https://www.youtube.com/results?search_query=Hip%20thrust%20%20proper%20form");
    expect(demoSearchUrl("Push-ups")).toBe("https://www.youtube.com/results?search_query=Push-ups%20proper%20form");
  });
});

describe("storage", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("keeps the keys already used on the live site", () => {
    expect(STORAGE_KEYS.why).toBe("p59_why");
    expect(STORAGE_KEYS.checklistItem(3)).toBe("p59_chk3");
  });

  it("reads and writes through localStorage", () => {
    const store = new Map();
    vi.stubGlobal("localStorage", { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, String(v)) });
    expect(lsSet("k", "v")).toBe(true);
    expect(lsGet("k")).toBe("v");
    expect(lsGet("missing")).toBeNull();
  });

  it("never throws when storage is blocked", () => {
    const boom = () => { throw new Error("blocked"); };
    vi.stubGlobal("localStorage", { getItem: boom, setItem: boom });
    expect(lsGet("k")).toBeNull();
    expect(lsSet("k", "v")).toBe(false);
  });
});

describe("sketch", () => {
  it("draws two frames with captions for a movement", () => {
    const svg = sketchSvg("legpress");
    expect(svg.startsWith('<svg class="sk" viewBox="0 0 240 104">')).toBe(true);
    expect(svg).toContain(">START</text>");
    expect(svg).toContain(">FINISH</text>");
    expect(svg).toContain('class="ar"');
  });

  it("uses custom captions when given", () => {
    expect(sketchMarkup("legswing")).toContain(">FORWARD</text>");
  });

  it("draws a single HOLD frame for static holds", () => {
    const markup = sketchMarkup("plank");
    expect(markup).toContain(">HOLD</text>");
    expect(markup).not.toContain('class="ar"');
  });

  it("falls back to the air squat for unknown keys", () => {
    expect(sketchMarkup("no-such-drawing")).toBe(sketchMarkup("airsquat"));
  });
});
