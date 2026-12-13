import { useCallback, useEffect, useRef, useState } from "react";

function readHash(routeIds, fallback) {
  const id = (window.location.hash || "#" + fallback).slice(1);
  return routeIds.includes(id) ? id : fallback;
}

/**
 * Hash routing (#today, #plan, …) — works on static hosting with no server rewrites.
 * Unknown hashes fall back to `fallback`. `onHashChange(route)` runs on every browser hash change.
 * @returns {[string, (id: string) => void]} current route and a navigate function
 */
export function useHashRoute(routeIds, fallback, onHashChange) {
  const [route, setRoute] = useState(() => readHash(routeIds, fallback));
  const callback = useRef(onHashChange);
  useEffect(() => { callback.current = onHashChange; });

  useEffect(() => {
    const handle = () => {
      const next = readHash(routeIds, fallback);
      setRoute(next);
      callback.current?.(next);
    };
    window.addEventListener("hashchange", handle);
    return () => window.removeEventListener("hashchange", handle);
  }, [routeIds, fallback]);

  const navigate = useCallback((id) => {
    window.location.hash = id;
    setRoute(id);
  }, []);

  return [route, navigate];
}
