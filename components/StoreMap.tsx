"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { cn } from "@/lib/utils";

// Top-down plan of the shop floor, pieced together from the owner's walkthrough video.
// Positions are approximate (TODO(owner): confirm). Each zone shows a real photo from the store.
type Zone = {
  id: string;
  n: number;
  name: string;
  body: string;
  img: string;
  alt: string;
  rect: { x: number; y: number; w: number; h: number };
};

const zones: Zone[] = [
  {
    id: "jams",
    n: 1,
    name: "Jam & preserves wall",
    body: "Floor-to-ceiling pine shelves of jams, jellies, preserves and honey.",
    img: "/img/store-jamwall.webp",
    alt: "Pine shelves stacked with jars of jam and preserves",
    rect: { x: 14, y: 40, w: 44, h: 176 },
  },
  {
    id: "nuts",
    n: 2,
    name: "Fruit & nut bar",
    body: "Tubs of dried fruit, trail mix and roasted nuts, grab-and-go for the boat.",
    img: "/img/store-nutbar.webp",
    alt: "Black display stacked with clear tubs of dried fruit and nuts",
    rect: { x: 120, y: 132, w: 92, h: 56 },
  },
  {
    id: "counter",
    n: 3,
    name: "Coffee & creamery counter",
    body: "Coffee poured to go and ice cream scooped at the pine counter. Pay here, and pick up online orders here too.",
    img: "/img/interior.webp",
    alt: "The pine service counter with the coffee setup behind it",
    rect: { x: 168, y: 36, w: 120, h: 52 },
  },
  {
    id: "coolers",
    n: 4,
    name: "Coolers & freezers",
    body: "Glass-door coolers and freezers along the right wall with cold drinks and ready-to-cook favorites for the lake house.",
    img: "/img/store-coolers.webp",
    alt: "A row of glass-door freezer cases",
    rect: { x: 344, y: 36, w: 42, h: 216 },
  },
  {
    id: "pantry",
    n: 5,
    name: "Pantry shelves",
    body: "Stone-ground grits, biscuit and cobbler mixes, flour, noodles, syrup and sauces on white built-in shelves.",
    img: "/img/store-shelves.webp",
    alt: "White shelves of baking mixes and grits",
    rect: { x: 236, y: 132, w: 82, h: 56 },
  },
  {
    id: "gifts",
    n: 6,
    name: "Keowee goods & gifts",
    body: "Keowee-label pickles, local soy candles and the Keowee Market tees.",
    img: "/img/store-pantry.webp",
    alt: "Keowee pickles, soy candles and maple syrup on a shelf",
    rect: { x: 76, y: 36, w: 74, h: 40 },
  },
];

export function StoreMap() {
  const [active, setActive] = useState(zones[0].id);
  const reduce = useReducedMotion();
  const zone = zones.find((z) => z.id === active)!;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-x-14 lg:gap-y-6">
      <div className="lg:col-span-6 lg:col-start-1 lg:row-start-1">
        <svg viewBox="0 0 400 300" className="h-auto w-full" role="group" aria-label="Store floor plan">
          {/* walls */}
          <rect x="6" y="28" width="388" height="236" fill="none" stroke="currentColor" strokeWidth="2" />
          {/* front door gap */}
          <line x1="150" y1="264" x2="196" y2="264" stroke="var(--color-cream)" strokeWidth="4" />
          <path d="M150 264 A46 46 0 0 1 196 218" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" opacity="0.6" />
          <text x="173" y="288" textAnchor="middle" className="fill-current" style={{ font: "500 9px var(--font-sans)", letterSpacing: "0.2em" }}>
            ENTRANCE
          </text>
          {zones.map((z) => {
            const on = z.id === active;
            return (
              <g
                key={z.id}
                role="button"
                tabIndex={0}
                aria-label={z.name}
                aria-pressed={on}
                className="cursor-pointer focus:outline-none [&:focus-visible>rect]:stroke-[var(--color-cedar)]"
                onClick={() => setActive(z.id)}
                onMouseEnter={() => setActive(z.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(z.id);
                  }
                }}
              >
                <rect
                  x={z.rect.x}
                  y={z.rect.y}
                  width={z.rect.w}
                  height={z.rect.h}
                  fill={on ? "var(--color-ink)" : "transparent"}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  style={{ transition: "fill 250ms" }}
                />
                <text
                  x={z.rect.x + z.rect.w / 2}
                  y={z.rect.y + z.rect.h / 2 + 5}
                  textAnchor="middle"
                  style={{ font: "400 16px var(--font-display)", fill: on ? "var(--color-paper)" : "currentColor", pointerEvents: "none" }}
                >
                  {z.n}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="lg:col-span-6 lg:col-start-7 lg:row-span-2 lg:row-start-1" aria-live="polite">
        <div className="relative aspect-[4/3] overflow-hidden bg-[var(--color-cream-2)] lg:aspect-[4/5]">
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={zone.id}
              className="absolute inset-0"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <Image src={zone.img} alt={zone.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="t-label mt-6 text-[var(--color-cedar-ink)]">Stop {zone.n}</p>
        <h3 className="t-section mt-2">{zone.name}</h3>
        <p className="muted mt-3 max-w-lg t-lede">{zone.body}</p>
      </div>

      <div className="lg:col-span-6 lg:col-start-1 lg:row-start-2">
        <ul className=" grid grid-cols-1 gap-1 sm:grid-cols-2">
          {zones.map((z) => (
            <li key={z.id}>
              <button
                type="button"
                onClick={() => setActive(z.id)}
                onMouseEnter={() => setActive(z.id)}
                aria-pressed={z.id === active}
                className={cn(
                  "flex min-h-11 w-full items-center gap-3 border-b border-[var(--color-hairline-ink)] py-3 text-left transition-opacity",
                  z.id === active ? "opacity-100" : "opacity-60 hover:opacity-100",
                )}
              >
                <span className="t-title w-6 shrink-0">{z.n}</span>
                <span className="font-medium">{z.name}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="t-meta muted mt-4">Map is approximate. Tap a number to look around.</p>
      </div>

    </div>
  );
}
