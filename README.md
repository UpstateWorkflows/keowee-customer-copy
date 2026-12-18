# Keowee Market & Creamery website

The website for Keowee Market & Creamery, 1217 Stamp Creek Road, Suite A, Salem SC 29676.

## Where things live

| To change... | Open this file |
|---|---|
| Hours, address, email, the "Order online" link | `lib/site.ts` |
| What's on the online-order menu, shelf lists | `lib/catalog.ts` |
| Home page words and photos | `app/page.tsx` |
| About page | `app/about/page.tsx` |
| Catering page | `app/catering/page.tsx` |
| "Sell with us" page | `app/suppliers/page.tsx` |
| Privacy policy | `app/privacy/page.tsx` |
| Top menu, footer | `components/Header.tsx`, `components/Footer.tsx` |
| Colors and fonts | `app/globals.css`, `app/layout.tsx` |
| Photos and video | `public/img`, `public/video` |

## How a change goes live

1. Edit a file (or ask Claude to).
2. Save it to GitHub (commit and push to the `main` branch).
3. Vercel sees the change and updates the live site in a minute or two.

## Running it on your own computer (optional)

You need Node.js 20 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Forms (catering, sell with us, pickup orders)

The forms check what people type but **do not send anything** until two settings are added in Vercel under
Settings > Environment Variables:

- `RESEND_API_KEY`: a key from a free resend.com account
- `INQUIRY_TO`: the inbox that should receive the form emails

Optional: `INQUIRY_FROM` (a sender on your own domain, once it is verified in Resend) and `NEXT_PUBLIC_SITE_URL`.
See `.env.example`.

## Before telling the public about the site

- The site is hidden from Google on purpose. To show it, change `app/robots.ts` and the `robots` line in
  `app/layout.tsx`.
- Some photos and the opening video were made with AI as stand-ins. Swap in real photos when you have them.
- Have an attorney read the privacy policy.
- The About page needs your own story.
