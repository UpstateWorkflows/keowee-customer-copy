import type { Metadata } from "next";
import Image from "next/image";
import { LeadForm } from "@/components/LeadForm";
import { SectionLabel } from "@/components/SectionLabel";
import { ScrollReveal } from "@/components/ui/scroll-reveal";

export const metadata: Metadata = {
  title: "Catering",
  description: "Grazing boards, biscuits, coffee service and ice cream socials for Lake Keowee gatherings, from Keowee Market & Creamery in Salem, SC.",
};

const offers = [
  { title: "Grazing boards", body: "Country ham, pimento cheese, pickles, preserves, crackers, fruit and nuts, laid out and ready to set down." },
  { title: "Biscuits & breakfast", body: "Trays for early tee times, fishing mornings and family weekends at the lake house." },
  { title: "Coffee service", body: "Hot coffee by the carafe with cups and fixings, for meetings, showers and Sunday mornings." },
  { title: "Ice cream socials", body: "Pints and scoops from the creamery for birthdays, reunions and the last night of vacation." },
];

export default function CateringPage() {
  return (
    <>
      <section className="relative flex min-h-[78svh] items-end overflow-hidden pt-[72px]">
        <Image src="/img/catering.webp" alt="A long farmhouse table set with boards of ham, cheese, pickles, biscuits and fruit" fill priority sizes="100vw" className="object-cover" />
        <div className="scrim-bottom absolute inset-0" aria-hidden />
        <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-14 md:px-10 md:pb-20">
          <p className="t-eyebrow rule-label left enter-rise"><span>Catering</span></p>
          <h1 className="t-hero mt-5 max-w-4xl enter-rise d-1">Feed the whole dock.</h1>
          <p className="t-lede mt-5 max-w-xl text-white/85 enter-rise d-2">Spreads built from our own shelves, packed for pickup and easy to set out.</p>
        </div>
      </section>

      <section className="on-cream">
        <div className="mx-auto max-w-[1400px] px-5 py-20 md:px-10 md:py-28">
          <SectionLabel>What we put together</SectionLabel>
          <div className="mt-14 grid grid-cols-1 gap-x-12 gap-y-10 md:grid-cols-2">
            {offers.map((o, i) => (
              <ScrollReveal key={o.title} delay={(i % 2) * 0.12} className="border-t-[1.5px] border-[var(--color-ink)] pt-6">
                <h2 className="t-section">{o.title}</h2>
                <p className="muted mt-3 max-w-lg t-lede">{o.body}</p>
              </ScrollReveal>
            ))}
          </div>
          <p className="t-meta muted mt-12 max-w-2xl">Menus change with the season. Tell us about your event and we&apos;ll reply with options and pricing.</p>
        </div>
      </section>

      <section className="on-cream border-t border-[var(--color-hairline-ink)]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
          <div className="md:col-span-4">
            <SectionLabel align="left">Request a quote</SectionLabel>
            <h2 className="t-section mt-6">Tell us about your gathering.</h2>
            <p className="muted mt-4">Date, headcount and what you have in mind. We&apos;ll get back to you by email.</p>
          </div>
          <div className="md:col-span-8">
            <LeadForm
              kind="catering"
              submitLabel="Send request"
              successTitle="Request sent."
              successBody="Thanks! We'll look over the details and reply by email with options."
              fields={[
                { name: "name", label: "Name", required: true, autoComplete: "name" },
                { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
                { name: "eventDate", label: "Event date", type: "date", required: true },
                { name: "guests", label: "Guests", type: "number", required: true, min: 1, max: 1000 },
                { name: "service", label: "Looking for", type: "select", required: true, options: ["Grazing boards", "Biscuits & breakfast", "Coffee service", "Ice cream social", "A mix", "Not sure yet"] },
                { name: "pickupOrDropoff", label: "Pickup or drop-off", type: "select", options: ["I'll pick up", "Ask about drop-off"], wide: true },
                { name: "notes", label: "Details", type: "textarea", placeholder: "Where it is, dietary needs, timing, anything else." },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
