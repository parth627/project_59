// Compact session labels for the Plan calendar cells.
import { SESSIONS } from "../../data/library/sessions";

/** "Easy 30'", "Long 7 km", "RACE", "Intervals", "Tempo", "Shake", "Rest". */
export function runLabel(day) {
  if (day.run === "race") return "RACE";
  if (day.run === "easy") return "Easy " + (day.t || "").replace(" min", "'");
  if (day.run === "long") return "Long " + (day.t || "").split(" ")[0] + " km";
  return SESSIONS[day.run].title.replace(" Run", "").replace("Shake-out", "Shake").replace("Rest / Walk", "Rest");
}

/** "Legs A", "Pull", "Core & Mobility", "Push". */
export const gymLabel = (id) => SESSIONS[id].title.replace(" & Core", "").split(" (")[0];
