// Plan lookups against the active training block.
import { ACTIVE_PROGRAM } from "../data/programs";
import { dateKey, dayKeyOf, MS_PER_DAY } from "./dates";

/** Run types that make a day "hard": extra pre-run fuel on Today, and listed in each week's summary on Plan. */
export const KEY_RUN_TYPES = ["int", "tempo", "long", "race"];
export const isKeyRun = (runId) => KEY_RUN_TYPES.includes(runId);

/** The plan week containing `date` (the last week starting on or before it), with its index. */
export function planFor(date, weeks = ACTIVE_PROGRAM.plan) {
  const dk = dateKey(date);
  for (let i = weeks.length - 1; i >= 0; i--) if (dk >= weeks[i].start) return { w: weeks[i], i };
  return null;
}

/** The plan week for `date` plus that day's entry (`day` is null when nothing is scheduled). */
export function dayPlan(date, weeks = ACTIVE_PROGRAM.plan) {
  const r = planFor(date, weeks);
  if (!r) return null;
  const dn = dayKeyOf(date);
  return { ...r, dn, day: r.w.d[dn] || null };
}

/** The quote for a given day; rotates through the list one per day. */
export function quoteFor(date, quotes = ACTIVE_PROGRAM.quotes) {
  return quotes[Math.floor(date / MS_PER_DAY) % quotes.length];
}
