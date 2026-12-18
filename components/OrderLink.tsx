import Link from "next/link";
import { site } from "@/lib/site";

// Every "order" button on the site. Goes to the owner's Square Online ordering page (site.orderUrl) in a new tab,
// so orders land in her Square POS; falls back to the site's own /shop page when orderUrl is null.
export function OrderLink({
  children,
  className,
  fallback = "/shop",
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  fallback?: string;
  onClick?: () => void;
}) {
  if (site.orderUrl) {
    return (
      <a href={site.orderUrl} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={fallback} className={className} onClick={onClick}>
      {children}
    </Link>
  );
}

// Props for a next/link that should point at the ordering page.
export const orderHref = (fallback = "/shop") => site.orderUrl ?? fallback;
export const orderLinkProps = site.orderUrl ? { target: "_blank", rel: "noopener noreferrer" } : {};
