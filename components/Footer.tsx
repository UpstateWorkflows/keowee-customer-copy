import Image from "next/image";
import Link from "next/link";
import { OrderLink } from "@/components/OrderLink";
import { addressLine, site } from "@/lib/site";

// Footer list links: a full 44px tap row on phones, the tighter list on desktop.
const footLink = "link-underline inline-flex min-h-11 items-center md:min-h-0";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-hairline)] bg-[var(--color-ink)]">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-5 py-16 md:grid-cols-12 md:px-10 md:py-20">
        <div className="md:col-span-5">
          <Image src="/img/logo-white.png" alt="Keowee Market & Creamery" width={1000} height={410} className="h-auto w-56" />
          <p className="muted mt-6 max-w-sm t-meta">Specialty grocery, coffee and ice cream on Stamp Creek Road, a few minutes from Lake Keowee.</p>
        </div>
        <div className="md:col-span-3">
          <p className="t-label mb-4">Visit</p>
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline block">
            {site.street}
            <br />
            {site.city}, {site.region} {site.postal}
          </a>
          <p className="muted mt-4 t-meta">{site.hours ? site.hours.map((h) => `${h.days} ${h.time}`).join(" · ") : "Hours posted in store. Email us anytime."}</p>
        </div>
        <div className="md:col-span-2">
          <p className="t-label mb-4">Order</p>
          <ul className="md:space-y-2">
            <li><OrderLink className={footLink}>Order online</OrderLink></li>
            {!site.orderUrl && <li><Link href="/pickup" className={footLink}>Pickup</Link></li>}
            <li><Link href="/catering" className={footLink}>Catering</Link></li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="t-label mb-4">Market</p>
          <ul className="md:space-y-2">
            <li><Link href="/about" className={footLink}>About</Link></li>
            <li><Link href="/suppliers" className={footLink}>Sell with us</Link></li>
            <li><a href={`mailto:${site.email}`} className={footLink}>Email</a></li>
            <li><Link href="/privacy" className={footLink}>Privacy</Link></li>
          </ul>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1400px] flex-col gap-2 border-t border-[var(--color-hairline)] px-5 py-6 t-meta muted md:flex-row md:justify-between md:px-10">
        <p>© {new Date().getFullYear()} Keowee Market & Creamery. {addressLine}.</p>
        <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center break-all md:min-h-0">{site.email}</a>
      </div>
    </footer>
  );
}
