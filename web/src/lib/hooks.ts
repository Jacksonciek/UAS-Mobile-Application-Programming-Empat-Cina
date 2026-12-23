"use client";
import { useCallback, useEffect, useEffectEvent, useState, useSyncExternalStore } from "react";
import { useAuth } from "@/components/providers";
import type { FoodItem } from "./types";

/** Runs `load` whenever `key` changes; a null key waits. */
export function useLoad<T>(key: string | null, load: () => Promise<T>) {
  const [state, setState] = useState<{ key: string | null; data?: T; error?: string }>({ key: null });
  const [tick, setTick] = useState(0);
  const run = useEffectEvent(load);
  useEffect(() => {
    if (key === null) return;
    let alive = true;
    run().then(
      (data) => alive && setState({ key, data }),
      (e: Error) => alive && setState({ key, error: e.message }),
    );
    return () => void (alive = false);
  }, [key, tick]);
  const current = state.key === key ? state : undefined;
  return { data: current?.data, error: current?.error, loading: !current, reload: () => setTick((t) => t + 1) };
}

const listeners = new Set<() => void>();
const cache = new Map<string, { raw: string | null; value: unknown }>();
function read<T>(key: string, initial: T): T {
  const raw = localStorage.getItem(key);
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value as T;
  let value = initial;
  try {
    if (raw) value = JSON.parse(raw);
  } catch {}
  cache.set(key, { raw, value });
  return value;
}
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
};

/** State kept in localStorage. `initial` must be a module-level constant. */
export function useLocal<T>(key: string, initial: T) {
  const value = useSyncExternalStore(subscribe, () => read(key, initial), () => initial);
  const set = useCallback(
    (next: (prev: T) => T) => {
      localStorage.setItem(key, JSON.stringify(next(read(key, initial))));
      listeners.forEach((cb) => cb());
    },
    [key, initial],
  );
  return [value, set] as const;
}

export type CartLine = { item: FoodItem; quantity: number };
const EMPTY: CartLine[] = [];

export function useCart() {
  const { user } = useAuth();
  const [lines, setLines] = useLocal<CartLine[]>(`cart:${user?.uid ?? "guest"}`, EMPTY);
  return {
    lines,
    count: lines.reduce((n, l) => n + l.quantity, 0),
    total: lines.reduce((n, l) => n + l.quantity * l.item.price, 0),
    quantityOf: (id: string) => lines.find((l) => l.item.id === id)?.quantity ?? 0,
    setQuantity: (item: FoodItem, quantity: number) =>
      setLines((prev) => {
        if (quantity < 1) return prev.filter((l) => l.item.id !== item.id);
        return prev.some((l) => l.item.id === item.id)
          ? prev.map((l) => (l.item.id === item.id ? { item, quantity } : l))
          : [...prev, { item, quantity }];
      }),
    clear: () => setLines(() => []),
  };
}
