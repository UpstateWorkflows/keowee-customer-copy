import Link from "next/link";
import { SectionLabel } from "@/components/SectionLabel";
import { OrderLink } from "@/components/OrderLink";

export default function NotFound() {
  return (
    <section className="on-cream flex min-h-[80svh] items-center pt-[72px]">
      <div className="mx-auto max-w-2xl px-5 py-24 text-center">
        <SectionLabel>Page not found</SectionLabel>
        <h1 className="t-display mt-6">That aisle doesn&apos;t exist.</h1>
        <p className="t-lede muted mx-auto mt-5 max-w-md">The page may have moved. Everything else is right where you left it.</p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link href="/" className="btn btn-ink">Back to the market</Link>
          <OrderLink className="btn btn-ghost-ink">Order online</OrderLink>
        </div>
      </div>
    </section>
  );
}
