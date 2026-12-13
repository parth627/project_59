import { useCallback, useState } from "react";

/**
 * The day shown on Today. Starts at `today` and jumps back to it when the day rolls over at midnight.
 * `renderId` changes on every selection, so day-specific UI can be re-mounted fresh
 * (e.g. session panels re-open even when the same day is picked again).
 * @returns {[Date, (date: Date) => void, number]} [view, select, renderId]
 */
export function useDaySelection(today) {
  const [state, setState] = useState(() => ({ today, view: today, renderId: 0 }));

  if (state.today !== today) {
    // Midnight rollover — React's "adjust state while rendering" pattern.
    setState((s) => ({ today, view: today, renderId: s.renderId + 1 }));
  }

  const select = useCallback((date) => setState((s) => ({ ...s, view: date, renderId: s.renderId + 1 })), []);
  return [state.view, select, state.renderId];
}
