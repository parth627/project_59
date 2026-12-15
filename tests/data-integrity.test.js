// Guards the data files: every reference between exercises, drawings, sessions, the plan and the log must resolve.
// Run `npm test` after editing anything under src/data.
import { describe, expect, it } from "vitest";
import { EXERCISES } from "../src/data/library/exercises";
import { SESSIONS } from "../src/data/library/sessions";
import { ILLUSTRATIONS } from "../src/data/library/illustrations";
import { ASANAS, ASANA_WEEK } from "../src/data/library/yoga";
import { ACTIVE_PROGRAM } from "../src/data/programs";
import { LOG } from "../src/data/logs";
import { WORKOUT_GROUPS } from "../src/pages/workouts/groups";
import { DAY_KEYS, dateKey, dayKeyOf, parseDateKey } from "../src/lib/dates";

const isDateKey = (k) => typeof k === "string" && /^\d{4}-\d{2}-\d{2}$/.test(k) && dateKey(parseDateKey(k)) === k;

describe("illustrations", () => {
  it.each(Object.entries(ILLUSTRATIONS))("%s has a start pose", (_, ill) => {
    for (const joint of ["h", "s", "p"]) expect(ill.A[joint]).toHaveLength(2);
    if (ill.lab) expect(ill.lab).toHaveLength(2);
  });
});

describe("exercise library", () => {
  it.each(Object.entries(EXERCISES))("%s is complete and has a drawing", (_, e) => {
    for (const field of ["name", "machine", "icon", "sets", "muscle", "feel", "mistake"]) expect(e[field], field).toBeTruthy();
    expect(e.steps.length).toBeGreaterThan(0);
    expect(ILLUSTRATIONS, `icon "${e.icon}"`).toHaveProperty(e.icon);
  });
});

describe("yoga library", () => {
  it("every asana has a drawing and complete text", () => {
    for (const [id, a] of Object.entries(ASANAS)) {
      expect(ILLUSTRATIONS[a.icon], `${id} → ${a.icon}`).toBeTruthy();
      for (const f of ["name", "english", "hold", "targets", "why", "feel", "mistake", "where"]) expect(a[f], `${id}.${f}`).toBeTruthy();
      expect(a.steps.length, id).toBeGreaterThanOrEqual(3);
    }
  });
  it("the program maps all seven weekdays to a known asana, each used once", () => {
    const week = ACTIVE_PROGRAM.asanaByDay;
    expect(week).toBe(ASANA_WEEK);
    expect(Object.keys(week).sort()).toEqual([...DAY_KEYS].sort());
    for (const k of DAY_KEYS) expect(ASANAS[week[k]], k).toBeTruthy();
    expect(new Set(Object.values(week)).size).toBe(7);
  });
});

describe("session templates", () => {
  const runs = Object.entries(SESSIONS).filter(([, s]) => s.run);
  const strength = Object.entries(SESSIONS).filter(([, s]) => !s.run);

  it.each(Object.entries(SESSIONS))("%s has its headline fields", (_, s) => {
    for (const field of ["title", "emoji", "sub", "why"]) expect(s[field], field).toBeTruthy();
  });

  it.each(runs)("run %s has steps and a drawing", (_, s) => {
    expect(s.how.length).toBeGreaterThan(0);
    expect(ILLUSTRATIONS).toHaveProperty(s.icon);
  });

  it.each(strength)("strength %s only uses known exercises", (_, s) => {
    expect(s.warm).toBeTruthy();
    expect(s.cool).toBeTruthy();
    expect(s.ex.length).toBeGreaterThan(0);
    for (const key of s.ex) expect(EXERCISES, `exercise "${key}"`).toHaveProperty(key);
    for (const key of Object.keys(s.rx || {})) expect(s.ex, `rx override "${key}"`).toContain(key);
  });

  it("Workouts page groups list existing sessions, each once", () => {
    const ids = WORKOUT_GROUPS.flatMap((g) => g.ids);
    for (const id of ids) expect(SESSIONS).toHaveProperty(id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});

describe("active program", () => {
  const { plan, races, calendar, quotes, preStartMessage } = ACTIVE_PROGRAM;

  it("weeks start on a Monday, in strictly increasing order", () => {
    expect(plan.length).toBeGreaterThan(0);
    plan.forEach((w, i) => {
      expect(isDateKey(w.start), w.start).toBe(true);
      expect(dayKeyOf(parseDateKey(w.start)), `${w.label} start ${w.start}`).toBe("mon");
      if (i > 0) expect(w.start > plan[i - 1].start, `${w.label} starts after the previous week`).toBe(true);
      for (const field of ["label", "phase", "km"]) expect(w[field], field).toBeTruthy();
    });
  });

  it("every planned day uses a day key and existing sessions of the right kind", () => {
    for (const w of plan) {
      for (const [dn, day] of Object.entries(w.d)) {
        const where = `${w.label} / ${dn}`;
        expect(DAY_KEYS, where).toContain(dn);
        expect(day.run || day.gym || day.home, `${where} schedules something`).toBeTruthy();
        if (day.run) expect(SESSIONS[day.run]?.run, `${where}: run "${day.run}"`).toBe(true);
        if (day.gym) expect(SESSIONS[day.gym] && !SESSIONS[day.gym].run, `${where}: gym "${day.gym}"`).toBe(true);
        if (day.home) expect(day.home, `${where}: home day (Today and Plan always show the "home" session)`).toBe("home");
        if (day.race) expect(day.run, `${where}: race day`).toBe("race");
      }
    }
  });

  it("races, calendar bounds and copy are valid", () => {
    expect(races.length).toBeGreaterThan(0);
    for (const r of races) {
      expect(isDateKey(r.date), r.date).toBe(true);
      expect(r.name).toBeTruthy();
      expect(r.detail).toBeTruthy();
    }
    expect(isDateKey(calendar.min) && isDateKey(calendar.max)).toBe(true);
    expect(calendar.min <= calendar.max).toBe(true);
    expect(preStartMessage).toBeTruthy();
    expect(quotes.length).toBeGreaterThan(0);
  });
});

describe("run log", () => {
  it.each(Object.entries(LOG))("%s is a valid entry", (key, entry) => {
    expect(isDateKey(key)).toBe(true);
    expect(entry.title).toBeTruthy();
    expect(entry.note).toBeTruthy();
    expect(entry.stats.length).toBeGreaterThan(0);
    for (const row of entry.stats) expect(row).toHaveLength(2);
  });

  const files = import.meta.glob(["../src/data/logs/*.js", "!../src/data/logs/index.js"], { eager: true, import: "default" });

  it("merges every year file into LOG", () => {
    const total = Object.values(files).reduce((n, entries) => n + Object.keys(entries).length, 0);
    expect(total).toBeGreaterThan(0);
    expect(Object.keys(LOG)).toHaveLength(total);
  });

  it("each year file only holds dates from its own year", () => {
    expect(Object.keys(files).length).toBeGreaterThan(0);
    for (const [path, entries] of Object.entries(files)) {
      const year = path.match(/(\d{4})\.js$/)?.[1];
      expect(year, `${path} should be named <year>.js`).toBeTruthy();
      for (const key of Object.keys(entries)) expect(key.startsWith(year + "-"), `${key} in ${path}`).toBe(true);
    }
  });
});
