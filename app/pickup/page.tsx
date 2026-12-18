import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { PickupCheckout } from "./PickupCheckout";
import { CounterBand } from "@/components/CounterBand";
import { SectionLabel } from "@/components/SectionLabel";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Order for pickup",
  description: "Order coffee, ice cream and eats from Keowee Market & Creamery, choose a pickup time, and pay at the counter.",
};

export default function PickupPage() {
  // Ordering runs through the owner's Square page while site.orderUrl is set; our own cart checkout sits unused.
  if (site.orderUrl) redirect("/shop");
  return (
    <>
      <section className="on-cream pt-[72px]">
        <div className="mx-auto max-w-[1200px] px-5 pb-24 pt-16 md:px-10 md:pt-24">
          <SectionLabel align="left">Pickup</SectionLabel>
          <h1 className="t-display mt-6 max-w-3xl enter-rise">Pick a time. We&apos;ll have it ready.</h1>
          <p className="t-lede muted mt-5 max-w-2xl enter-rise d-1">
            Send your coffee, ice cream and eats order with a pickup time. We&apos;ll email to confirm, then have it waiting at the counter. You pay when you pick up. Pickup is Monday to Saturday, 8 AM to 6 PM.
          </p>
          <PickupCheckout />
        </div>
      </section>
      <CounterBand linked compact />
    </>
  );
}
