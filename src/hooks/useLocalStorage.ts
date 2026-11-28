"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * useState that persists to localStorage. Returns [value, setValue, ready].
 * `ready` turns true once the stored value has been read on the client, which
 * lets callers avoid hydration mismatches and first-paint animation flashes.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {
      /* ignore corrupt or unavailable storage */
    }
    setReady(true);
  }, [key]);

  const update = useCallback(
    (next: T | ((previous: T) => T)) => {
      setValue((previous) => {
        const resolved = typeof next === "function" ? (next as (p: T) => T)(previous) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          /* storage full or blocked */
        }
        return resolved;
      });
    },
    [key],
  );

  return [value, update, ready] as const;
}
