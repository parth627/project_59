import { describe, expect, it } from "vitest";
import { dayPlan, isKeyRun, planFor, quoteFor } from "../src/lib/plan";
import { parseDateKey } from "../src/lib/dates";
import { focusLine, weekLine } from "../src/pages/today/focus";
import { gymLabel, runLabel } from "../src/pages/plan/labels";

const D = parseDateKey;
const WEEKS = [
  { start: "2027-01-04", label: "A", phase: "BASE", d: { mon: { run: "easy", t: "30 min", gym: "legsA" } } },
  { start: "2027-01-11", label: "B", phase: "ABSORB", d: { sun: { run: "long", t: "8 km" } } },
];

describe("planFor / dayPlan", () => {
  it("returns null before the first week", () => {
    expect(planFor(D("2027-01-03"), WEEKS)).toBeNull();
    expect(dayPlan(D("2027-01-03"), WEEKS)).toBeNull();
  });

  it("finds the week whose start is the latest on or before the date", () => {
    expect(planFor(D("2027-01-04"), WEEKS).i).toBe(0);
    expect(planFor(D("2027-01-10"), WEEKS).i).toBe(0);
    expect(planFor(D("2027-01-11"), WEEKS).i).toBe(1);
    expect(planFor(D("2027-06-01"), WEEKS).i).toBe(1); // after the plan: the last week keeps applying
  });

  it("dayPlan picks that weekday's entry, or null", () => {
    expect(dayPlan(D("2027-01-04"), WEEKS).day).toEqual(WEEKS[0].d.mon);
    expect(dayPlan(D("2027-01-05"), WEEKS)).toMatchObject({ dn: "tue", day: null });
  });

  it("uses the active program by default", () => {
    expect(planFor(D("2026-12-13")).w.label).toBe("Week 0 · Launch weekend");
    expect(dayPlan(D("2027-02-07")).day.race).toBe(true);
  });
});

describe("key runs and quotes", () => {
  it("isKeyRun", () => {
    for (const r of ["int", "tempo", "long", "race"]) expect(isKeyRun(r)).toBe(true);
    for (const r of ["easy", "rest", "shake", undefined]) expect(isKeyRun(r)).toBe(false);
  });

  it("quoteFor shows each quote once per cycle, one per day, then wraps", () => {
    const quotes = ["a", "b", "c"];
    const day = (n) => new Date(D("2027-01-04").getTime() + n * 864e5);
    const week = [0, 1, 2, 3, 4, 5].map((n) => quoteFor(day(n), quotes));
    expect(new Set(week.slice(0, 3)).size).toBe(3);
    expect(week.slice(3)).toEqual(week.slice(0, 3));
  });
});

describe("Today copy", () => {
  it("focusLine covers every case", () => {
    expect(focusLine(null, "Starts soon")).toBe("Starts soon");
    expect(focusLine({ w: { phase: "BASE" }, day: null })).toMatch(/^Nothing scheduled/);
    expect(focusLine({ w: { phase: "RACE" }, day: { run: "race", race: true } })).toBe("This is it.");
    expect(focusLine({ w: { phase: "ABSORB" }, day: { run: "easy" } })).toMatch(/^Easier week/);
    expect(focusLine({ w: { phase: "BASE" }, day: { home: "home" } })).toMatch(/^No gym today/);
    expect(focusLine({ w: { phase: "BASE" }, day: { run: "long" } })).toMatch(/^Outdoors/);
    expect(focusLine({ w: { phase: "BASE" }, day: { run: "rest" } })).toMatch(/^Rest is in the plan/);
    expect(focusLine({ w: { phase: "BASE" }, day: { run: "easy", gym: "legsA" } })).toMatch(/^Run first/);
    expect(focusLine({ w: { phase: "BASE" }, day: { run: "tempo" } })).toBe("Fuel at 6:40.");
  });

  it("weekLine", () => {
    expect(weekLine(null, "Monday")).toBe("Off plan · Monday");
    expect(weekLine({ w: { label: "Week 1 · Build", phase: "BASE" } }, "Monday")).toBe("Week 1 · Build · BASE · Monday");
  });
});

describe("Plan cell labels", () => {
  it("runLabel", () => {
    expect(runLabel({ run: "easy", t: "30 min" })).toBe("Easy 30'");
    expect(runLabel({ run: "long", t: "7 km · second half faster" })).toBe("Long 7 km");
    expect(runLabel({ run: "race", t: "VADODARA 10K" })).toBe("RACE");
    expect(runLabel({ run: "int", t: "6 rounds" })).toBe("Intervals");
    expect(runLabel({ run: "tempo" })).toBe("Tempo");
    expect(runLabel({ run: "shake" })).toBe("Shake");
    expect(runLabel({ run: "rest" })).toBe("Rest");
  });

  it("gymLabel", () => {
    expect(gymLabel("legsA")).toBe("Legs A");
    expect(gymLabel("pull")).toBe("Pull");
    expect(gymLabel("core")).toBe("Core & Mobility");
  });
});
