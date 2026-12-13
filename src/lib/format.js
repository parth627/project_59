// Number / time formatting.

/** Seconds → "m:ss", e.g. 352 → "5:52". */
export function formatMinSec(seconds) {
  const m = Math.floor(seconds / 60), s = Math.round(seconds % 60);
  return m + ":" + (s < 10 ? "0" : "") + s;
}

/** Per-km split seconds → [{km, split, elapsed}] with the running total. */
export function cumulativeSplits(kmSeconds) {
  let elapsed = 0;
  return kmSeconds.map((split, i) => ({ km: i + 1, split, elapsed: (elapsed += split) }));
}

/** YouTube search for a short form demo of an exercise ("Hip thrust / glute bridge" → "Hip thrust proper form"). */
export function demoSearchUrl(exerciseName) {
  return "https://www.youtube.com/results?search_query=" + encodeURIComponent(exerciseName.replace(/\/.*$/, "") + " proper form");
}
