import React, { createContext, useContext, useEffect, useState } from "react";
import { dateKey, startOfToday } from "../lib/dates";

const CHECK_EVERY_MS = 60_000;
const TodayContext = createContext(null);

/**
 * Provides "today" (local midnight) to the whole app and rolls it over at midnight,
 * even when the tab stays open: checked every minute and whenever the tab becomes visible.
 * The Date object only changes identity when the day changes.
 */
export function TodayProvider({ children }) {
  const [today, setToday] = useState(startOfToday);

  useEffect(() => {
    const check = () => setToday((prev) => {
      const now = startOfToday();
      return dateKey(now) === dateKey(prev) ? prev : now;
    });
    const onVisibility = () => { if (!document.hidden) check(); };
    const timer = setInterval(check, CHECK_EVERY_MS);
    document.addEventListener("visibilitychange", onVisibility);
    return () => { clearInterval(timer); document.removeEventListener("visibilitychange", onVisibility); };
  }, []);

  return <TodayContext.Provider value={today}>{children}</TodayContext.Provider>;
}

export function useToday() {
  const today = useContext(TodayContext);
  if (!today) throw new Error("useToday() must be used inside <TodayProvider>");
  return today;
}
