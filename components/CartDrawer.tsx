"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, X } from "lucide-react";
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerTitle } from "@/components/ui/drawer";
import { useCart } from "@/components/CartProvider";
import { productById } from "@/lib/catalog";
import { formatCents } from "@/lib/money";

export function CartDrawer() {
  const { open, setOpen, lines, setQty, subtotalCents, hydrated } = useCart();

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerContent aria-describedby="bag-desc">
        <div className="flex items-start justify-between border-b border-[var(--color-hairline)] px-6 py-5">
          <div>
            <DrawerTitle>Your pickup bag</DrawerTitle>
            <DrawerDescription id="bag-desc">Pay when you pick up at the market.</DrawerDescription>
          </div>
          <DrawerClose className="-mr-2 grid h-11 w-11 place-items-center" aria-label="Close bag">
            <X className="h-5 w-5" strokeWidth={1.25} />
          </DrawerClose>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {hydrated && lines.length === 0 && (
            <div className="py-16 text-center">
              <p className="t-title">Nothing here yet.</p>
              <p className="muted mt-2 t-meta">Add coffee, ice cream or eats, then grab it on your way to the lake.</p>
              <DrawerClose asChild>
                <Link href="/shop" className="btn btn-ghost mt-8">See the menu</Link>
              </DrawerClose>
            </div>
          )}
          <ul className="divide-y divide-[var(--color-hairline)]">
            {lines.map((l) => {
              const p = productById(l.id);
              if (!p) return null;
              return (
                <li key={`${l.id}-${l.option ?? ""}`} className="flex gap-4 py-5">
                  <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-[var(--color-ink-2)]">
                    <Image src={p.image} alt="" fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-3">
                      <p className="font-medium leading-snug">{p.name}</p>
                      <p className="t-meta">{formatCents(p.priceCents * l.qty)}</p>
                    </div>
                    {l.option && <p className="t-meta muted">{l.option}</p>}
                    <div className="mt-auto flex items-center gap-1 pt-3">
                      <button
                        type="button"
                        onClick={() => setQty(l.id, l.option, l.qty - 1)}
                        className="grid h-11 w-11 place-items-center border border-[var(--color-hairline)]"
                        aria-label={`Remove one ${p.name}`}
                      >
                        <Minus className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                      <span className="w-10 text-center tabular-nums" aria-live="polite">{l.qty}</span>
                      <button
                        type="button"
                        onClick={() => setQty(l.id, l.option, l.qty + 1)}
                        className="grid h-11 w-11 place-items-center border border-[var(--color-hairline)]"
                        aria-label={`Add one ${p.name}`}
                      >
                        <Plus className="h-4 w-4" strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        {lines.length > 0 && (
          <div className="border-t border-[var(--color-hairline)] px-6 py-5">
            <div className="flex items-baseline justify-between">
              <span className="t-label">Subtotal</span>
              <span className="t-title">{formatCents(subtotalCents)}</span>
            </div>
            <p className="t-meta muted mt-1">Sales tax is added at the register. No card needed online.</p>
            <DrawerClose asChild>
              <Link href="/pickup" className="btn btn-light mt-5 w-full">Choose a pickup time</Link>
            </DrawerClose>
          </div>
        )}
      </DrawerContent>
    </Drawer>
  );
}
