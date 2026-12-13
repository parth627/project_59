import { describe, expect, it } from "vitest";
import { addDays, dateKey, dayKeyOf, daysUntil, isSameDay, mondayOf, parseDateKey } from "../src/lib/dates";

describe("dates", () => {
  it("dateKey and parseDateKey round-trip local dates", () => {
    for (const k of ["2026-12-07", "2027-01-01", "2027-02-28", "2028-02-29"]) expect(dateKey(parseDateKey(k))).toBe(k);
    expect(dateKey(new Date(2027, 0, 5, 23, 59))).toBe("2027-01-05");
  });

  it("addDays crosses month and year boundaries", () => {
    expect(dateKey(addDays(parseDateKey("2026-12-30"), 3))).toBe("2027-01-02");
    expect(dateKey(addDays(parseDateKey("2027-03-01"), -1))).toBe("2027-02-28");
  });

  it("mondayOf returns the Monday of a Mon–Sun week", () => {
    expect(dateKey(mondayOf(parseDateKey("2026-12-13")))).toBe("2026-12-07"); // Sunday
    expect(dateKey(mondayOf(parseDateKey("2026-12-14")))).toBe("2026-12-14"); // Monday
    expect(dateKey(mondayOf(parseDateKey("2027-01-02")))).toBe("2026-12-28"); // Saturday, across new year
  });

  it("dayKeyOf / isSameDay", () => {
    expect(dayKeyOf(parseDateKey("2027-02-07"))).toBe("sun");
    expect(dayKeyOf(parseDateKey("2027-02-22"))).toBe("mon");
    expect(isSameDay(parseDateKey("2027-02-07"), new Date(2027, 1, 7))).toBe(true);
  });

  it("daysUntil counts whole days and never goes negative", () => {
    expect(daysUntil(parseDateKey("2027-02-07"), parseDateKey("2026-12-13"))).toBe(56);
    expect(daysUntil(parseDateKey("2027-02-07"), parseDateKey("2027-02-07"))).toBe(0);
    expect(daysUntil(parseDateKey("2027-02-07"), parseDateKey("2027-03-01"))).toBe(0);
  });
});
