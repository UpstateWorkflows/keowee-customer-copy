// Everything here is a confirmed fact from the owner's materials (logo, storefront photos, store video, Google listing).
// Items marked TODO need the owner's confirmation before launch.
export const site = {
  name: "Keowee Market & Creamery",
  shortName: "Keowee Market",
  email: "keoweemarketandcreamery@gmail.com",
  // The market's Square Online order page (pickup only, ASAP, no scheduled times). Orders placed
  // there land straight in the Square POS. While this is set, every "order" button on the site links here, the
  // header Bag is hidden and /pickup redirects to /shop. Set it to null to bring back the site's own pay-at-pickup
  // cart. What's on the Square menu is listed in lib/catalog.ts orderOnline.
  orderUrl: "https://keoweemarket.local.site/s/order" as string | null,
  street: "1217 Stamp Creek Road, Suite A",
  city: "Salem",
  region: "SC",
  postal: "29676",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Keowee+Market+%26+Creamery+1217+Stamp+Creek+Rd+Salem+SC+29676",
  // From the Google Business listing (Oct 2026).
  hours: [
    { days: "Mon to Sat", time: "8 AM to 6 PM" },
    { days: "Sunday", time: "Closed" },
  ] as null | { days: string; time: string }[],
  openingHoursSpec: [{ days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], opens: "08:00", closes: "18:00" }],
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.keoweemarketandcreamery.com",
} as const;

export const addressLine = `${site.street}, ${site.city}, ${site.region} ${site.postal}`;
