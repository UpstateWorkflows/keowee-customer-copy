import type { Metadata } from "next";
import Image from "next/image";
import { MenuItemRow } from "@/components/MenuItemRow";
import { SectionLabel } from "@/components/SectionLabel";
import { OrderLink } from "@/components/OrderLink";
import { categories, isOrderOnline, orderOnlineHeading, orderOnlineList, productsIn, shelves } from "@/lib/catalog";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Order ahead",
  description: `Order ${orderOnlineList} from Keowee Market & Creamery online and pick it up at the counter in Salem, SC.`,
};

export default function ShopPage() {
  return (
    <>
      <section className="on-cream pt-[72px]">
        <div className="mx-auto max-w-[1400px] px-5 pb-10 pt-16 md:px-10 md:pt-24">
          <SectionLabel align="left">Order ahead</SectionLabel>
          <h1 className="t-display mt-6 max-w-3xl enter-rise">{site.orderUrl ? orderOnlineHeading : "Coffee, ice cream & eats, ready when you are."}</h1>
          {site.orderUrl ? (
            <>
              <p className="t-lede muted mt-5 max-w-2xl enter-rise d-1">
                Place your order on our online ordering page and we&apos;ll have it ready for you at the counter. It&apos;s the easiest way to grab what you need on your way to the lake.
              </p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row enter-rise d-2">
                <OrderLink className="btn btn-ink">Order online</OrderLink>
                <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost-ink">Get directions</a>
              </div>
            </>
          ) : (
            <>
              <p className="t-lede muted mt-5 max-w-2xl enter-rise d-1">
                Order ahead, choose a pickup time at checkout and pay at the counter. No card needed online.
              </p>
              <nav aria-label="Menu sections" className="mt-10 flex flex-wrap gap-3 enter-rise d-2">
                {categories.map((c) => (
                  <a key={c.id} href={`#${c.id}`} className="btn btn-ghost-ink">{c.title}</a>
                ))}
              </nav>
            </>
          )}
        </div>
      </section>

      {categories.map((c) => {
        const items = productsIn(c.id);
        return (
          <section key={c.id} id={c.id} className="on-cream scroll-mt-[72px] border-t border-[var(--color-hairline-ink)]">
            <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-5 py-16 md:grid-cols-12 md:gap-16 md:px-10 md:py-24">
              <div className="relative aspect-[4/3] overflow-hidden md:col-span-5 md:aspect-[4/5]">
                <Image src={c.image} alt={c.imageAlt} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
              </div>
              <div className="md:col-span-7">
                <SectionLabel align="left">{c.label}</SectionLabel>
                <h2 className="t-section mt-6">{c.title}</h2>
                <p className="muted mt-3 max-w-xl">{c.blurb}</p>
                {site.orderUrl ? (
                  isOrderOnline(c.id) ? (
                    <OrderLink className="btn btn-ghost-ink mt-8">Order online</OrderLink>
                  ) : (
                    <p className="mt-8 border-y border-[var(--color-hairline-ink)] py-6 t-meta muted">
                      Not on our online menu yet. Stop by the counter and we&apos;ll take care of you.
                    </p>
                  )
                ) : items.length > 0 ? (
                  <ul className="mt-8 border-t border-[var(--color-hairline-ink)]">
                    {items.map((p) => <MenuItemRow key={p.id} product={p} />)}
                  </ul>
                ) : (
                  <p className="mt-8 border-y border-[var(--color-hairline-ink)] py-6 t-meta muted">
                    The {c.title.toLowerCase()} menu for online ordering is coming soon. Until then, stop by the counter and we&apos;ll take care of you.
                  </p>
                )}
              </div>
            </div>
          </section>
        );
      })}

      <section className="border-t border-[var(--color-hairline)]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-5 py-20 md:grid-cols-12 md:px-10 md:py-24">
          <div className="md:col-span-5">
            <SectionLabel align="left">In the store</SectionLabel>
            <h2 className="t-section mt-6">Groceries and gifts are in-store only.</h2>
            <p className="muted mt-4 max-w-md">Our shelves sell through quickly and some items take a few days to restock, so we keep the grocery side for walk-in shopping. Come browse, and ask at the counter if you&apos;re looking for something. We&apos;re always happy to help.</p>
          </div>
          <ul className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 md:col-span-7">
            {shelves.map((s) => (
              <li key={s.title} className="border-b border-[var(--color-hairline)] py-5">
                <p className="t-title">{s.title}</p>
                <p className="t-meta muted mt-1">{s.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
