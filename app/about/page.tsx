import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";
import { OrderLink } from "@/components/OrderLink";
import { site } from "@/lib/site";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "About",
  description: "Keowee Market & Creamery is a specialty grocery, coffee counter and creamery on Stamp Creek Road in Salem, SC, near Lake Keowee.",
};

// TODO(owner): replace the middle section with the owners' own story (who, why, when they opened). Nothing personal is invented here.
export default function AboutPage() {
  return (
    <>
      <section className="relative flex min-h-[86svh] items-end overflow-hidden pt-[72px]">
        <Image src="/img/storefront-dusk.webp" alt="The Keowee Market building with its cedar timber porch and stone piers at golden hour" fill priority sizes="100vw" className="object-cover" />
        <div className="scrim-bottom absolute inset-0" aria-hidden />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-14 md:px-10 md:pb-20">
          <p className="t-eyebrow rule-label left enter-rise"><span>About the market</span></p>
          <h1 className="t-hero mt-5 max-w-4xl enter-rise d-1">Under the cedar porch on Stamp Creek Road.</h1>
        </div>
      </section>

      <section className="on-cream">
        <div className="mx-auto max-w-3xl px-5 py-20 text-center md:py-28">
          <Image src="/img/logo-ink.png" alt="Keowee Market & Creamery" width={1000} height={410} className="mx-auto h-auto w-64 md:w-80" />
          <ScrollReveal><p className="t-lede mx-auto mt-12 max-w-2xl">
            Keowee Market &amp; Creamery is a small-town market for the folks who live around Lake Keowee and the ones who come up for the weekend. We keep the shelves stocked with specialty groceries, Southern pantry staples and the little things you forgot to pack, with hot coffee and an ice cream counter inside.
          </p></ScrollReveal>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-4 px-5 py-20 md:grid-cols-3 md:px-10 md:py-24">
          {[
            { img: "/img/store-jamwall.webp", alt: "Jams and preserves on pine shelves", title: "Specialty finds", body: "Preserves, pantry goods and treats from around the South, including Marsh Hen Mill grits and soy candles poured in Easley." },
            { img: "/img/icecream.webp", alt: "A waffle cone with two scoops", title: "A creamery inside", body: "Scoops at the counter and pints for the freezer. The best part of the drive home." },
            { img: "/img/store-shelves.webp", alt: "Baking mixes and Keowee tees on the shelves", title: "The lake-weekend run", body: "Grits, biscuit mix, syrup and a Keowee tee, all in one stop." },
          ].map((c, i) => (
            <ScrollReveal key={c.title} delay={i * 0.12}>
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image src={c.img} alt={c.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
              </div>
              <h2 className="t-title mt-5">{c.title}</h2>
              <p className="muted mt-2">{c.body}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="on-cream">
        <div className="mx-auto max-w-[1400px] px-5 py-20 text-center md:px-10 md:py-24">
          <SectionLabel>Visit</SectionLabel>
          <p className="t-display mt-6">
            {site.street}, {site.city}, {site.region}
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ink">Get directions</a>
            <OrderLink className="btn btn-ghost-ink">Order online</OrderLink>
          </div>
        </div>
      </section>
    </>
  );
}
