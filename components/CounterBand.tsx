import Image from "next/image";
import Link from "next/link";
import { orderHref, orderLinkProps } from "@/components/OrderLink";

// The two full-bleed creamery + coffee panels (home page and order pages).
// With `linked`, each panel links to the ordering page (Square when site.orderUrl is set, else its /shop section).
const panels = [
  { id: "icecream", img: "/img/icecream.webp", alt: "A waffle cone with two scoops of ice cream", label: "The Creamery", title: "Hand-scooped ice cream", body: "A cone for the ride home, or a pint for the freezer at the lake house." },
  { id: "coffee", img: "/img/coffee.webp", alt: "A white mug of hot coffee on a sunlit wood counter", label: "The Counter", title: "Hot coffee, poured to go", body: "Fill up before the boat ramp or sit a minute on the porch." },
];

export function CounterBand({ linked = false, compact = false }: { linked?: boolean; compact?: boolean }) {
  return (
    <section className="border-t border-[var(--color-hairline)] bg-[var(--color-ink)] text-[var(--color-paper)]">
      <div className="grid grid-cols-1 md:grid-cols-2">
        {panels.map((c) => {
          const inner = (
            <>
              <Image src={c.img} alt={c.alt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              <div className="scrim-bottom absolute inset-0" aria-hidden />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-12">
                <p className="t-eyebrow">{c.label}</p>
                <h3 className="t-display mt-3">{c.title}</h3>
                <p className="mt-3 max-w-md text-white/85">{c.body}</p>
                {linked && <p className="t-label mt-6 link-underline inline-block">Order online</p>}
              </div>
            </>
          );
          const box = `group relative block aspect-[4/5] overflow-hidden md:aspect-auto ${compact ? "md:min-h-[560px]" : "md:min-h-[760px]"}`;
          return linked ? (
            <Link key={c.id} href={orderHref(`/shop#${c.id}`)} {...orderLinkProps} className={box}>{inner}</Link>
          ) : (
            <div key={c.id} className={box}>{inner}</div>
          );
        })}
      </div>
    </section>
  );
}
