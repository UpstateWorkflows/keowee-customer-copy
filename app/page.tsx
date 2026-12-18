import Image from "next/image";
import Link from "next/link";
import { HeroVideo } from "@/components/HeroVideo";
import { SectionLabel } from "@/components/SectionLabel";
import { StoreMap } from "@/components/StoreMap";
import { CounterBand } from "@/components/CounterBand";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { categories, isOrderOnline, orderOnlineHeading, orderOnlineList, shelves } from "@/lib/catalog";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { site } from "@/lib/site";
import { OrderLink, orderHref, orderLinkProps } from "@/components/OrderLink";

const doors = [
  {
    href: orderHref("/pickup"),
    external: !!site.orderUrl,
    label: "Order ahead",
    title: "Order ahead, grab it on the way",
    body: "Place your order online before you head out, and we'll have it ready for you at the counter.",
    cta: "Order online",
    image: "/img/coffee.webp",
    alt: "A white mug of hot coffee on a sunlit wood counter",
  },
  {
    href: "/catering",
    label: "Catering",
    title: "Spreads for the lake house",
    body: "Having folks over? Boards, biscuits, coffee service and ice cream for gatherings big and small.",
    cta: "Learn more",
    image: "/img/catering.webp",
    alt: "A farmhouse table set with ham, pimento cheese, pickles, biscuits and fruit",
  },
  {
    href: "/suppliers",
    label: "Suppliers",
    title: "Make something good? Sell it here",
    body: "We're always glad to meet local farmers, bakers and makers. Tell us what you make.",
    cta: "Learn more",
    image: "/img/store-jamwall.webp",
    alt: "Shelves of jams and preserves beside the fruit and nut bar",
  },
];

const faqs = [
  site.orderUrl
    ? { q: "How do I order ahead?", a: "Tap Order online to open our ordering page. Pick what you'd like, place your order, and we'll have it ready for you at the counter." }
    : { q: "How does pickup work?", a: "Add items to your bag, pick a day and time, and send the order. We'll have it ready at the counter. You pay in store when you pick up, so there's no card needed online." },
  { q: "Can I order groceries for pickup?", a: `Not online for now. Our online menu is just ${orderOnlineList} at the moment. Our grocery shelves sell through quickly and some items take a few days to restock, so groceries and gifts are in-store only. Come browse, and ask at the counter if you're looking for something. We're always happy to help.` },
  { q: "How far ahead should I ask about catering?", a: "The sooner the better, especially for weekends on the lake. Send your date and headcount and we'll get back to you with what we can put together." },
  { q: "I make jam, honey, baked goods or crafts. Can I sell here?", a: "We'd love to hear from you. Fill out the supplier form with what you make and where you're based, and we'll be in touch." },
];

export default function Home() {
  return (
    <>
      {/* Hero: the fly-in from the lake to the front porch */}
      <section className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-[var(--color-ink)]">
        <HeroVideo />
        <div className="scrim-hero absolute inset-0" aria-hidden />
        <div className="relative mx-auto flex h-full max-w-[1400px] flex-col justify-end px-5 pb-14 md:px-10 md:pb-20">
          <p className="t-eyebrow rule-label left enter-rise">
            <span>Salem, South Carolina</span>
          </p>
          <h1 className="t-hero mt-5 max-w-4xl enter-rise d-1">Specialty grocery, coffee &amp; ice cream on the way to the lake.</h1>
          <p className="t-lede mt-6 max-w-2xl text-white/85 enter-rise d-2">
            Come on in. Grab a hot coffee and a scoop, stock up for the lake house, and stay a minute. We&apos;re glad you stopped by.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row enter-rise d-3">
            <OrderLink className="btn btn-light">Order online</OrderLink>
            <Link href="/catering" className="btn btn-ghost">Plan catering</Link>
          </div>
        </div>
      </section>

      {/* Three ways in */}
      <section className="on-cream">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
          <SectionLabel>Welcome in</SectionLabel>
          <ScrollReveal className="mx-auto mt-6 max-w-3xl"><h2 className="t-display text-center">Stop in, order ahead, or let us feed the whole dock.</h2></ScrollReveal>
          <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
            {doors.map((d, i) => (
              <ScrollReveal key={d.href} delay={i * 0.12}><Link href={d.href} {...(d.external ? orderLinkProps : {})} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-cream-2)]">
                  <Image src={d.image} alt={d.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <p className="t-label mt-6 text-[var(--color-cedar-ink)]">{d.label}</p>
                <h3 className="t-title mt-2">{d.title}</h3>
                <p className="muted mt-2">{d.body}</p>
                <span className="link-underline t-label mt-4 inline-block">{d.cta}</span>
              </Link></ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* On the shelves: real photos from the store */}
      <section>
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 py-20 md:grid-cols-12 md:gap-10 md:px-10 md:py-28">
          <div className="md:col-span-5 md:pr-6">
            <SectionLabel align="left">On the shelves</SectionLabel>
            <ScrollReveal className="mt-6"><h2 className="t-section">A pantry worth the detour.</h2></ScrollReveal>
            <ScrollReveal delay={0.15}><p className="t-lede muted mt-5">Specialty groceries, Southern staples and lake-weekend essentials, stocked on open white shelves you can browse in five minutes or fifty. Take your time. There&apos;s no rush here.</p></ScrollReveal>
            <ul className="mt-10 divide-y divide-[var(--color-hairline)] border-y border-[var(--color-hairline)]">
              {shelves.map((s) => (
                <li key={s.title} className="flex flex-col py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <span className="font-medium">{s.title}</span>
                  <span className="t-meta muted sm:text-right">{s.note}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 content-start gap-3 md:col-span-7 md:gap-4">
            <div className="relative col-span-2 aspect-[16/10] overflow-hidden">
              <Image src="/img/interior.webp" alt="Inside the market: the jam wall, the fruit and nut bar and the pine coffee counter" fill sizes="(min-width: 768px) 55vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image src="/img/store-shelves.webp" alt="Baking mixes and Keowee t-shirts on white shelving" fill sizes="(min-width: 768px) 28vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image src="/img/store-pantry.webp" alt="Keowee-label pickles, soy candles and maple syrup" fill sizes="(min-width: 768px) 28vw, 50vw" className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Walk the store: interactive floor plan with real photos */}
      <section id="store-map" className="on-cream">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
          <SectionLabel align="left">Walk the store</SectionLabel>
          <ScrollReveal className="mt-6 max-w-2xl"><h2 className="t-section">Know where everything is before you walk in.</h2></ScrollReveal>
          <div className="mt-14"><StoreMap /></div>
        </div>
      </section>

      {/* Creamery + coffee */}
      <CounterBand />

      {/* Shop rail */}
      <section className="on-cream">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0 md:max-w-2xl md:flex-1">
              <SectionLabel align="left">Order ahead</SectionLabel>
              <ScrollReveal className="mt-6"><h2 className="t-section">{site.orderUrl ? orderOnlineHeading : "Coffee, ice cream & eats, ready when you are."}</h2></ScrollReveal>
            </div>
            <OrderLink className="link-underline t-label inline-flex min-h-11 items-center self-start md:self-auto">{site.orderUrl ? "Order online" : "See the menu"}</OrderLink>
          </div>
          <div className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0">
            {categories.map((c) => {
              // Only categories on the owner's Square menu link out; the rest go to their /shop section ("in the store for now").
              const online = !site.orderUrl || isOrderOnline(c.id);
              return (
              <Link key={c.id} href={online ? orderHref(`/shop#${c.id}`) : `/shop#${c.id}`} {...(online ? orderLinkProps : {})} className="group block w-[78vw] shrink-0 snap-start sm:w-[46vw] md:w-auto">
                <div className="relative aspect-[4/5] overflow-hidden bg-[var(--color-cream-2)]">
                  <Image src={c.image} alt={c.imageAlt} fill sizes="(min-width: 768px) 33vw, 80vw" className="object-cover" />
                </div>
                <p className="t-label mt-5 text-[var(--color-cedar-ink)]">{c.label}</p>
                <h3 className="t-title mt-1">{c.title}</h3>
                <p className="muted mt-2 t-meta">{c.blurb}</p>
                <span className="link-underline t-label mt-4 inline-block">{online ? "Order online" : "In the store for now"}</span>
              </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* About band */}
      <section className="relative">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-12 px-5 py-20 md:grid-cols-12 md:gap-16 md:px-10 md:py-28">
          <div className="relative aspect-[4/5] overflow-hidden md:col-span-5">
            <Image src="/img/storefront-real.webp" alt="The Keowee Market sign over the front door, with the Open sign lit and a chalkboard out front" fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>
          <div className="md:col-span-6 md:col-start-7">
            <SectionLabel align="left">About</SectionLabel>
            <ScrollReveal className="mt-6"><h2 className="t-display">A neighborhood market for the lake.</h2></ScrollReveal>
            <ScrollReveal delay={0.15}><p className="t-lede muted mt-6">
              Keowee Market &amp; Creamery sits under the cedar porch on Stamp Creek Road in Salem. Inside you&apos;ll find specialty groceries, Southern pantry staples, a freezer case, hot coffee, an ice cream counter and a friendly hello. Neighbors, lake folks and first-timers are all welcome here.
            </p></ScrollReveal>
            <Link href="/about" className="btn btn-ghost mt-10">Our story</Link>
          </div>
        </div>
      </section>

      {/* FAQ (21st.dev accordion, restyled) */}
      <section className="on-cream">
        <div className="mx-auto max-w-3xl px-5 py-20 md:py-28">
          <SectionLabel>Good to know</SectionLabel>
          <ScrollReveal className="mt-6"><h2 className="t-section text-center">Questions, answered.</h2></ScrollReveal>
          <Accordion type="single" collapsible className="mt-12 border-t border-[var(--color-hairline-ink)]">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`q${i}`} className="border-[var(--color-hairline-ink)]">
                <AccordionTrigger>{f.q}</AccordionTrigger>
                <AccordionContent className="muted">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Visit */}
      <section className="relative overflow-hidden">
        <Image src="/img/aerial.webp" alt="" fill sizes="100vw" className="object-cover opacity-45" />
        <div className="relative mx-auto max-w-[1400px] px-5 py-24 text-center md:px-10 md:py-36">
          <SectionLabel>Y&apos;all come see us</SectionLabel>
          <p className="t-display mx-auto mt-6 max-w-4xl text-balance">
            {site.street.replace("Suite A", "Suite A")}
            <br />
            {site.city}, {site.region} {site.postal}
          </p>
          {site.hours && (
            <p className="t-eyebrow mt-8 flex flex-wrap justify-center gap-x-4 gap-y-2">
              {site.hours.map((h, i) => (
                <span key={h.days} className="whitespace-nowrap">{i > 0 && <span aria-hidden className="mr-4">·</span>}{h.days} {h.time}</span>
              ))}
            </p>
          )}
          <p className="t-lede mx-auto mt-6 max-w-xl">The coffee&apos;s on and the ice cream&apos;s cold. We&apos;d love to see you.</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light">Get directions</a>
            <a href={`mailto:${site.email}`} className="btn btn-ghost">Email the market</a>
          </div>
        </div>
      </section>
    </>
  );
}
