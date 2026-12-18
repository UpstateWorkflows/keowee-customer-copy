# Keowee Market & Creamery website

Specialty grocery, coffee and ice cream at 1217 Stamp Creek Road, Suite A, Salem SC 29676 (near Lake Keowee).
The people editing this site are the store's owners, not programmers: explain changes in plain English.

## Stack
Next.js 16 (App Router) + Tailwind v4 (theme in `app/globals.css`) + TypeScript. Hosted on Vercel; pushing to `main` deploys.
Resend sends the form emails. See `README.md` for the file map.

## Commands
`npm run dev` · `npm run build` (run before every push) · `node scripts/optimize-images.mjs` (resizes photos into `public/img`)

## Rules
- Never invent menu items, prices, hours or facts about the store. Ask the owner.
- The store is a "specialty grocery". Say "local" only about a specific item the owner confirms is local.
- Online ordering is the store's Square Online page, set in `lib/site.ts` (`orderUrl`). Every order button uses
  `components/OrderLink.tsx`. Prices live in Square only: don't copy them into the site.
- What can be ordered online is listed in `lib/catalog.ts` (`orderOnline`). Add a category there only after it is on the Square menu.
- Motion stays calm: hovers change color, opacity or underline only. No parallax, zooms or sliding text.
- Colors: logo black #151515, white, cream and one cedar accent. Square corners. Small cedar text on cream uses `--color-cedar-ink`.
- The logo is the real artwork (`public/img/logo-white.png`, `logo-ink.png`). Don't redraw it in a font.
- Forms stay in demo mode (send nothing) until `RESEND_API_KEY` and `INQUIRY_TO` are set in Vercel.
- The site is hidden from search engines until launch (`app/robots.ts`, `robots` in `app/layout.tsx`).
- Never put passwords or keys in a file. They go in Vercel's Environment Variables.
- Keep Next.js on the latest patch release for security.
