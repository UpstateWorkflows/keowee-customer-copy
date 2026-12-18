import type { Metadata } from "next";
import Image from "next/image";
import { LeadForm } from "@/components/LeadForm";
import { SectionLabel } from "@/components/SectionLabel";

export const metadata: Metadata = {
  title: "Sell with us",
  description: "Local farmers, bakers and makers: apply to stock your goods at Keowee Market & Creamery in Salem, SC.",
};

const looking = [
  "Jams, jellies, honey and preserves",
  "Baked goods and breads",
  "Produce, eggs and seasonal flowers",
  "Sauces, pickles and pantry goods",
  "Candles, soaps and handmade gifts",
  "Coffee, dairy and frozen favorites",
];

const steps = [
  { n: "Tell us", body: "Send the form below with what you make, where you're based and a link if you have one." },
  { n: "Sample", body: "If it's a fit, we'll set up a time for you to drop off samples and talk pricing." },
  { n: "Stock", body: "We agree on quantities and delivery, and your goods go on our shelves." },
];

export default function SuppliersPage() {
  return (
    <>
      <section className="pt-[72px]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-end gap-12 px-5 pb-20 pt-16 md:grid-cols-12 md:px-10 md:pt-24">
          <div className="md:col-span-6">
            <SectionLabel align="left">Suppliers</SectionLabel>
            <h1 className="t-display mt-6 enter-rise">Make something good? Put it on our shelves.</h1>
            <p className="t-lede muted mt-6 max-w-xl enter-rise d-1">
              Some of our favorite goods come from people around the Upstate, like the soy candles poured in Easley. We are always looking for more local farmers, bakers and makers.
            </p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden md:col-span-6 enter-fade d-2">
            <Image src="/img/store-pantry.webp" alt="Local candles, Keowee-label pickles and maple syrup on the market shelves" fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
          </div>
        </div>
      </section>

      <section className="border-t border-[var(--color-hairline)]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-14 px-5 py-20 md:grid-cols-2 md:px-10 md:py-24">
          <div>
            <p className="t-label">What we look for</p>
            <ul className="mt-6 divide-y divide-[var(--color-hairline)] border-y border-[var(--color-hairline)]">
              {looking.map((l) => (
                <li key={l} className="t-title py-4">{l}</li>
              ))}
            </ul>
          </div>
          <div>
            <p className="t-label">How it works</p>
            <ol className="mt-6 space-y-8">
              {steps.map((s) => (
                <li key={s.n} className="border-l-[1.5px] border-[var(--color-cedar)] pl-6">
                  <p className="t-title">{s.n}</p>
                  <p className="muted mt-2">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="on-cream">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 py-20 md:grid-cols-12 md:px-10 md:py-28">
          <div className="md:col-span-4">
            <SectionLabel align="left">Apply</SectionLabel>
            <h2 className="t-section mt-6">Introduce yourself.</h2>
            <p className="muted mt-4">Any food you sell needs to meet South Carolina rules for your product. If you&apos;re not sure, ask and we&apos;ll point you the right way.</p>
          </div>
          <div className="md:col-span-8">
            <LeadForm
              kind="supplier"
              submitLabel="Send application"
              successTitle="Thanks for reaching out."
              successBody="We read every one. If it's a fit for the shelves, we'll email you to set up samples."
              fields={[
                { name: "business", label: "Business name", required: true, autoComplete: "organization" },
                { name: "name", label: "Your name", required: true, autoComplete: "name" },
                { name: "email", label: "Email", type: "email", required: true, autoComplete: "email" },
                { name: "phone", label: "Phone", type: "tel", autoComplete: "tel" },
                { name: "location", label: "Where you're based", required: true, placeholder: "Town, county" },
                { name: "category", label: "Category", type: "select", required: true, options: ["Jams, honey & preserves", "Baked goods", "Produce, eggs & flowers", "Sauces & pantry", "Dairy & frozen", "Coffee", "Gifts & handmade", "Other"] },
                { name: "link", label: "Website or social", wide: true, placeholder: "https://" },
                { name: "products", label: "What you make", type: "textarea", required: true, placeholder: "Products, sizes, how often you could restock, wholesale pricing if you have it." },
              ]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
