"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * The enquiry list: programmes a parent wants to ask about.
 * It takes the place of the shopping cart on the magic shop site (there are no fees or payments here).
 */
const KEY = "mc-enquiry";
const EVENT = "mc-enquiry";
const EMPTY: string[] = [];
let cacheRaw: string | null = null;
let cacheList: string[] = EMPTY;

function read(): string[] {
  const raw = localStorage.getItem(KEY);
  if (raw !== cacheRaw) {
    cacheRaw = raw;
    try {
      const v = raw ? JSON.parse(raw) : [];
      cacheList = Array.isArray(v) ? v.filter((x) => typeof x === "string") : EMPTY;
    } catch {
      cacheList = EMPTY;
    }
  }
  return cacheList;
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

function write(list: string[]) {
  localStorage.setItem(KEY, JSON.stringify(list));
  window.dispatchEvent(new Event(EVENT));
}

export function useEnquiry() {
  const slugs = useSyncExternalStore(subscribe, read, () => EMPTY);
  const has = useCallback((slug: string) => slugs.includes(slug), [slugs]);
  const add = useCallback((slug: string) => {
    const cur = read();
    if (!cur.includes(slug)) write([...cur, slug]);
  }, []);
  const remove = useCallback((slug: string) => write(read().filter((s) => s !== slug)), []);
  const toggle = useCallback((slug: string) => (read().includes(slug) ? remove(slug) : add(slug)), [add, remove]);
  const clear = useCallback(() => write([]), []);
  return { slugs, count: slugs.length, has, add, remove, toggle, clear };
}
