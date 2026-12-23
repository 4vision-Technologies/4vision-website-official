"use client";

import { useSyncExternalStore } from "react";

/* The <html> class is the source of truth for the theme. */
function subscribe(callback) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

export const isDarkNow = () => document.documentElement.classList.contains("dark");

export function useIsDark() {
  return useSyncExternalStore(subscribe, isDarkNow, () => false);
}