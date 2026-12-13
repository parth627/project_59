// Calendar helpers. Dates are local-time Date objects at midnight; keys are "YYYY-MM-DD".
import { APP } from "../config";

/** Day keys indexed by Date#getDay() (0 = Sunday). */
export const DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
export const DAY_LABELS = { mon: "Mon", tue: "Tue", wed: "Wed", thu: "Thu", fri: "Fri", sat: "Sat", sun: "Sun" };
export const MS_PER_DAY = 864e5;

export function dateKey(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

export function parseDateKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export function addDays(d, n) {
  const x = new Date(d);
  x.setDate(d.getDate() + n);
  return x;
}

/** Monday of the Mon–Sun week containing `d`. */
export function mondayOf(d) {
  const x = new Date(d);
  x.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return x;
}

export const dayKeyOf = (d) => DAY_KEYS[d.getDay()];

export const isSameDay = (a, b) => a.getTime() === b.getTime();

/** Whole days from `from` until `target`, never negative. */
export function daysUntil(target, from) {
  return Math.max(0, Math.round((target - from) / MS_PER_DAY));
}

export const formatDate = (d, options) => d.toLocaleDateString(APP.locale, options);
export const formatTime = (d, options) => d.toLocaleTimeString(APP.locale, options);

/** "Sun, 13 Dec" style. */
export const SHORT_DATE = { weekday: "short", day: "numeric", month: "short" };
