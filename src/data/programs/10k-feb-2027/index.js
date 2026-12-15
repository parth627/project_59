// Training block: Dec 2026 → Feb 2027 — two 10K races (Vadodara sub-59, Ahmedabad 55:00).
import { PLAN } from "./plan";
import { QUOTES } from "./quotes";
import { ASANA_WEEK } from "../../library/yoga";

export default {
  id: "10k-feb-2027",
  plan: PLAN,
  quotes: QUOTES,
  /** Asana of the day on Today, by weekday (keys into library/yoga.js). */
  asanaByDay: ASANA_WEEK,
  /** Countdown cards on Today, in display order. */
  races: [
    { name: "Vadodara 10K", date: "2027-02-07", detail: "Sun 7 Feb · target sub-59" },
    { name: "Ahmedabad 10K", date: "2027-02-22", detail: "Mon 22 Feb · target 55" },
  ],
  /** Bounds of the date picker on Today. */
  calendar: { min: "2026-12-12", max: "2027-02-24" },
  /** Shown on Today for dates before the first plan week. */
  preStartMessage: "Plan starts Sat 12 Dec.",
};
