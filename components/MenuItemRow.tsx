"use client";

import { useId, useState } from "react";
import { useCart } from "@/components/CartProvider";
import type { Product } from "@/lib/catalog";
import { formatCents } from "@/lib/money";

// A menu line (name, note, price, add button) for coffee, ice cream and eatery items.
export function MenuItemRow({ product: p }: { product: Product }) {
  const { add } = useCart();
  const [option, setOption] = useState<string | undefined>(undefined);
  const groupId = useId();
  const needsOption = Boolean(p.options) && !option;

  return (
    <li className="border-b border-[var(--color-hairline-ink)] py-6">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="t-title">
          {p.name}
          {p.seasonal && <span className="t-label ml-3 align-middle text-[var(--color-cedar-ink)]">Seasonal</span>}
        </h3>
        <p className="shrink-0 font-medium">{formatCents(p.priceCents)}</p>
      </div>
      <p className="muted mt-1 t-meta">{p.blurb}</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        {p.options ? (
          <fieldset>
            <legend className="t-label mb-2" id={groupId}>{p.options.label}</legend>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby={groupId}>
              {p.options.values.map((v) => (
                <label key={v} className="cursor-pointer">
                  <input type="radio" name={`${p.id}-opt`} value={v} className="peer sr-only" onChange={() => setOption(v)} checked={option === v} />
                  <span className="t-label inline-flex min-h-11 min-w-11 items-center justify-center border-[1.5px] border-[var(--color-hairline-ink)] px-3 peer-checked:border-current peer-checked:bg-[var(--color-ink)] peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-[var(--color-cedar-light)]">
                    {v}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : <span />}
        <button type="button" className="btn btn-ink sm:w-auto" disabled={needsOption} onClick={() => add(p.id, option)}>
          {needsOption ? `Choose a ${p.options!.label.toLowerCase()}` : "Add to pickup bag"}
        </button>
      </div>
    </li>
  );
}
