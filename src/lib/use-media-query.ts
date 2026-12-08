"use client";

import { useSyncExternalStore } from "react";

/**
 * Subscribes to a CSS media query. Returns false during SSR and hydration,
 * then the real value, so server and client markup always match.
 */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Large screens, tall enough for pinned layouts, without reduced motion. */
export const PIN_QUERY =
  "(min-width: 1024px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)";

/** Large screens without reduced motion (height doesn't matter). */
export const LG_MOTION_QUERY = "(min-width: 1024px) and (prefers-reduced-motion: no-preference)";
