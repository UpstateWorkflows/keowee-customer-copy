"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCart } from "@/components/CartProvider";
import { MenuToggleIcon } from "@/components/ui/menu-toggle-icon";
import { OrderLink, orderHref, orderLinkProps } from "@/components/OrderLink";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

// With site.orderUrl set, "Order" goes to the owner's Square ordering page and the Pickup page (our own cart) drops out.
const nav: { href: string; label: string; external?: boolean }[] = [
  { href: orderHref(), label: "Order online", external: !!site.orderUrl },
  ...(site.orderUrl ? [] : [{ href: "/pickup", label: "Pickup" }]),
  { href: "/catering", label: "Catering" },
  { href: "/suppliers", label: "Suppliers" },
  { href: "/about", label: "About" },
];

const EASE = [0.22, 1, 0.36, 1] as const;

export function Header() {
  const pathname = usePathname();
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const { count, hydrated, setOpen } = useCart();
  const reduce = useReducedMotion();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setMenu(false), [pathname]);

  // Menu open: lock page scroll, close on Escape.
  useEffect(() => {
    if (!menu) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  const solid = !overHero || scrolled || menu;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        solid ? "border-b border-[var(--color-hairline)] bg-[var(--color-ink)]" : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="relative z-10 mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-6 px-5 md:px-10">
        <Link href="/" aria-label="Keowee Market & Creamery, home" className="shrink-0">
          <Image src="/img/logo-white.png" alt="" width={1000} height={410} priority className="h-10 w-auto md:h-11" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {/* Plain hover (no letter-flip animation): brighten + a thin underline. */}
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              {...(n.external ? orderLinkProps : {})}
              aria-current={pathname === n.href ? "page" : undefined}
              className={cn("nav-link t-label py-3 leading-none", pathname === n.href ? "opacity-100" : "opacity-75")}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          {!site.orderUrl && (
          <button type="button" onClick={() => setOpen(true)} className="t-label flex h-11 items-center gap-2 px-3">
            Bag{" "}
            <span className="relative inline-block min-w-[2.2em] overflow-hidden tabular-nums">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={hydrated ? count : 0}
                  className="inline-block"
                  initial={reduce ? false : { y: "-100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={reduce ? undefined : { y: "100%", opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE }}
                >
                  ({hydrated ? count : 0})
                </motion.span>
              </AnimatePresence>
            </span>
          </button>
          )}
          <button
            type="button"
            className="-mr-2 grid h-11 w-11 place-items-center lg:hidden"
            aria-expanded={menu}
            aria-controls="mobile-nav"
            aria-label={menu ? "Close menu" : "Open menu"}
            onClick={() => setMenu((v) => !v)}
          >
            <MenuToggleIcon open={menu} className="h-8 w-8" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menu && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            className="fixed inset-x-0 bottom-0 top-[72px] flex flex-col overflow-y-auto bg-[var(--color-ink)] px-5 pb-10 pt-4 lg:hidden"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <ul>
              {nav.map((n, i) => (
                <li key={n.href} className="overflow-hidden border-b border-[var(--color-hairline)]">
                  <motion.div
                    initial={reduce ? false : { y: "100%" }}
                    animate={{ y: 0 }}
                    exit={reduce ? undefined : { y: "60%", opacity: 0 }}
                    transition={{ duration: 0.45, delay: reduce ? 0 : 0.08 + i * 0.05, ease: EASE }}
                  >
                    <Link
                      href={n.href}
                      {...(n.external ? orderLinkProps : {})}
                      onClick={() => setMenu(false)}
                      aria-current={pathname === n.href ? "page" : undefined}
                      className="block py-5"
                    >
                      <span className="t-display">{n.label}</span>
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div
              className="mt-auto pt-10"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: reduce ? 0 : 0.35, ease: EASE }}
            >
              <p className="t-label">{site.street}</p>
              <p className="t-meta muted mt-1">
                {site.city}, {site.region} · {site.hours?.map((h) => `${h.days} ${h.time}`).join(" · ")}
              </p>
              <OrderLink onClick={() => setMenu(false)} className="btn btn-light mt-6 w-full">
                Order online
              </OrderLink>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
