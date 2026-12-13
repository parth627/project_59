// The one-line coaching focus under the date on Today.

/** @param dp result of dayPlan(date) — null before the plan starts */
export function focusLine(dp, preStartMessage) {
  if (!dp) return preStartMessage;
  const d = dp.day;
  if (!d) return "Nothing scheduled. Walk, stretch, sleep.";
  if (d.race) return "This is it.";
  if (dp.w.phase === "ABSORB") return "Easier week on purpose — resist the urge to add.";
  if (d.home) return "No gym today. 25 minutes at home, then enjoy the day.";
  if (d.run === "long") return "Outdoors. Slow. Strava on. This is the week's most important hour.";
  if (d.run === "rest") return "Rest is in the plan on purpose.";
  if (d.gym) return "Run first, then strength. Fuel at 6:40.";
  return "Fuel at 6:40.";
}

/** "Week 1 · Build · BASE · Monday" — or "Off plan · …" before the plan starts. */
export function weekLine(dp, weekdayName) {
  return (dp ? dp.w.label + " · " + dp.w.phase : "Off plan") + " · " + weekdayName;
}
