"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { productById } from "@/lib/catalog";

export type CartLine = { id: string; option?: string; qty: number };
type CartCtx = {
  lines: CartLine[];
  hydrated: boolean;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (id: string, option?: string) => void;
  setQty: (id: string, option: string | undefined, qty: number) => void;
  clear: () => void;
  count: number;
  subtotalCents: number;
};

const Ctx = createContext<CartCtx | null>(null);
const KEY = "keowee-bag-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [open, setOpen] = useState(false);

  // Storage is read only after mount so server and first client render match.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setLines((JSON.parse(raw) as CartLine[]).filter((l) => productById(l.id)));
    } catch {}
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {}
  }, [lines, hydrated]);

  const add = useCallback((id: string, option?: string) => {
    setLines((prev) => {
      const hit = prev.find((l) => l.id === id && l.option === option);
      if (hit) return prev.map((l) => (l === hit ? { ...l, qty: Math.min(20, l.qty + 1) } : l));
      return [...prev, { id, option, qty: 1 }];
    });
    setOpen(true);
  }, []);
  const setQty = useCallback((id: string, option: string | undefined, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => !(l.id === id && l.option === option))
        : prev.map((l) => (l.id === id && l.option === option ? { ...l, qty: Math.min(20, qty) } : l)),
    );
  }, []);
  const clear = useCallback(() => setLines([]), []);

  const value = useMemo(() => {
    const count = lines.reduce((n, l) => n + l.qty, 0);
    const subtotalCents = lines.reduce((n, l) => n + (productById(l.id)?.priceCents ?? 0) * l.qty, 0);
    return { lines, hydrated, open, setOpen, add, setQty, clear, count, subtotalCents };
  }, [lines, hydrated, open, add, setQty, clear]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useCart outside CartProvider");
  return c;
}
