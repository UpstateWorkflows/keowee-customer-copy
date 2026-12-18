"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { useCart } from "@/components/CartProvider";
import type { Product } from "@/lib/catalog";
import { formatCents } from "@/lib/money";

export function ProductCard({ product: p }: { product: Product }) {
  const { add } = useCart();
  const [option, setOption] = useState<string | undefined>(undefined);
  const groupId = useId();
  const needsOption = Boolean(p.options) && !option;

  return (
    <article className="flex h-full flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-cream-2)]">
        <Image src={p.image} alt={p.imageAlt} fill sizes="(min-width: 768px) 33vw, 80vw" className="object-cover" />
        {p.seasonal && <span className="t-label absolute left-3 top-3 bg-[var(--color-ink)] px-3 py-2 text-white">Seasonal</span>}
      </div>
      <div className="mt-5 flex items-baseline justify-between gap-4">
        <h3 className="t-title">{p.name}</h3>
        <p className="shrink-0 font-medium">{formatCents(p.priceCents)}</p>
      </div>
      <p className="muted mt-2 t-meta">{p.blurb}</p>

      {p.options && (
        <fieldset className="mt-4">
          <legend className="t-label mb-2" id={groupId}>{p.options.label}</legend>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby={groupId}>
            {p.options.values.map((v) => (
              <label key={v} className="cursor-pointer">
                <input type="radio" name={`${p.id}-opt`} value={v} className="peer sr-only" onChange={() => setOption(v)} checked={option === v} />
                <span className="t-label inline-flex min-h-11 min-w-11 items-center justify-center border-[1.5px] border-[var(--color-hairline-ink)] px-3 peer-checked:border-current peer-checked:bg-[var(--color-ink)] peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-[var(--color-cedar-light)]">
                  {v.replace("X-Large", "XL").replace("Small", "S").replace("Medium", "M").replace("Large", "L")}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <button type="button" className="btn btn-ink mt-6 w-full" disabled={needsOption} onClick={() => add(p.id, option)}>
        {needsOption ? `Choose a ${p.options!.label.toLowerCase()}` : "Add to pickup bag"}
      </button>
    </article>
  );
}
