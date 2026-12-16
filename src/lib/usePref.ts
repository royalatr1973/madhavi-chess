"use client";

import { useCallback, useSyncExternalStore } from "react";

const EVENT = "mc-pref";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** A small preference (currency, time zone) remembered in this browser and shared across the page. */
export function usePref(key: string, fallback: () => string): [string, (v: string) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(`mc-${key}`) ?? fallback(),
    () => "",
  );
  const set = useCallback(
    (v: string) => {
      localStorage.setItem(`mc-${key}`, v);
      window.dispatchEvent(new Event(EVENT));
    },
    [key],
  );
  return [value, set];
}
