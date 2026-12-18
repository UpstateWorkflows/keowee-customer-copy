"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartProvider";
import { LeadForm } from "@/components/LeadForm";
import { productById } from "@/lib/catalog";
import { formatCents } from "@/lib/money";

// Half-hour slots inside store hours (Mon to Sat, 8 AM to 6 PM); last pickup 5:30.
const times = Array.from({ length: 20 }, (_, i) => {
  const h = 8 + Math.floor(i / 2);
  return `${h > 12 ? h - 12 : h}:${i % 2 ? "30" : "00"} ${h < 12 ? "AM" : "PM"}`;
});

export function PickupCheckout() {
  const { lines, subtotalCents, hydrated, clear } = useCart();
  const empty = hydrated && lines.length === 0;

  return (
    <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12">
      <aside className="lg:order-2 lg:col-span-5">
        <div className="border-[1.5px] border-[var(--color-hairline-ink)] p-6">
          <p className="t-label">Your order</p>
          {!hydrated ? (
            <p className="muted mt-4 t-meta">Loading your bag...</p>
          ) : empty ? (
            <div className="mt-4">
              <p className="muted">Your bag is empty.</p>
              <Link href="/shop" className="link-underline t-label mt-4 inline-block">See the menu</Link>
            </div>
          ) : (
            <>
              <ul className="mt-4 divide-y divide-[var(--color-hairline-ink)]">
                {lines.map((l) => {
                  const p = productById(l.id)!;
                  return (
                    <li key={`${l.id}-${l.option ?? ""}`} className="flex items-center gap-4 py-4">
                      <div className="relative h-16 w-14 shrink-0 overflow-hidden">
                        <Image src={p.image} alt="" fill sizes="56px" className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium leading-snug">{p.name}</p>
                        <p className="t-meta muted">
                          Qty {l.qty}
                          {l.option ? ` · ${l.option}` : ""}
                        </p>
                      </div>
                      <p className="t-meta">{formatCents(p.priceCents * l.qty)}</p>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-2 flex items-baseline justify-between border-t border-[var(--color-hairline-ink)] pt-4">
                <span className="t-label">Due at pickup</span>
                <span className="t-title">{formatCents(subtotalCents)}</span>
              </div>
              <p className="t-meta muted mt-1">Plus SC sales tax at the register.</p>
            </>
          )}
        </div>
      </aside>

      <div className="lg:order-1 lg:col-span-7">
        <LeadForm
          kind="pickup"
          disabled={empty}
          submitLabel="Send pickup order"
          successTitle="Order sent."
          successBody="Thanks! We'll email you to confirm your pickup time. Pay at the counter when you arrive."
          extra={() => ({ items: lines })}
          onSuccess={clear}
          fields={[
            { name: "name", label: "Name", required: true, autoComplete: "name" },
            { name: "phone", label: "Phone", type: "tel", required: true, autoComplete: "tel" },
            { name: "email", label: "Email", type: "email", required: true, autoComplete: "email", wide: true },
            { name: "pickupDate", label: "Pickup day", type: "date", required: true },
            { name: "pickupTime", label: "Pickup time", type: "select", options: times, required: true },
            { name: "notes", label: "Anything else?", type: "textarea", placeholder: "How you take your coffee, flavor swaps, allergies..." },
          ]}
        />
      </div>
    </div>
  );
}
