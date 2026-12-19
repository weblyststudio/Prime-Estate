# Prime Estate & Consultants — Real Estate Brokerage Demo

A mobile-first real estate brokerage website for Pakistani agencies (DHA, Bahria Town and other societies).
Built with **Next.js 16 (App Router)**, **Tailwind CSS 4**, **Framer Motion**, **Lenis** smooth scroll and **Lucide** icons.

> Portfolio demo by **Weblyst Studio**. The floating **"Want this site?"** button opens WhatsApp to the developer with a pre-typed enquiry.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (what Vercel runs)
npm run lint
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, **Add New → Project** and import the repo. No settings or environment variables are needed.
3. The link-preview image (`src/app/opengraph-image.tsx`) is generated during the build. Its address comes from `url` in `src/config/site.ts`, so update that if the domain changes.
   If you use a custom domain, you can set `NEXT_PUBLIC_SITE_URL=https://yourdomain.com` in Vercel.

`public/og-image.png` is a ready-made 1200×630 copy of the preview image, so you can upload it anywhere by hand (Facebook ads, LinkedIn, a portfolio site).

## Where to edit things

| You want to change…                                  | Edit this file                                |
| ---------------------------------------------------- | --------------------------------------------- |
| Brand name, phone, WhatsApp, address, nav links      | `src/config/site.ts`                          |
| "Want this site?" button text and pre-typed message  | `src/config/site.ts` → `portfolio`            |
| Property listings (price, size, block, photo)        | `src/data/listings.ts`                        |
| Society cards (counts, average price, trend)         | `src/data/societies.ts`                       |
| Consultants                                          | `src/data/consultants.ts`                     |
| Search dropdown options                              | `src/data/options.ts`                         |
| Transfer and tax rates (filer / non-filer)           | `src/lib/transfer-cost.ts`                    |
| Marla / Kanal unit sizes                             | `src/lib/area.ts`                             |
| WhatsApp message templates                           | `src/lib/whatsapp.ts`                         |
| Colours and fonts                                    | `src/app/globals.css` (`@theme`) and `src/app/layout.tsx` |

## Folder structure

```
src/
├─ app/                 layout, page, global styles, favicon, share image
├─ config/site.ts       ← brand and contact settings (start here)
├─ context/             shared search/filter state (hero ⇄ listings ⇄ societies)
├─ data/                listings, societies, consultants, dropdown options
├─ lib/                 formatting (Crore/Lac), WhatsApp links, area and tax maths, scrolling
├─ types/               shared TypeScript types
└─ components/
   ├─ layout/           Navbar, Footer, Logo, mobile action bar, "Want this site?" button, smooth scroll
   ├─ sections/         one file or folder per page section, in page order
   │  ├─ hero/          Hero + HeroSearch
   │  ├─ listings/      Listings grid + PropertyCard
   │  ├─ tools/         AreaConverter + CostEstimator
   │  └─ TrustBar, Societies, SellWithUs, Consultants, Contact
   └─ ui/               reusable pieces (Reveal, SplitWords, Segmented, SelectField, Counter, SmartImage…)
```

## Notes

- Listings, figures and tax rates are illustrative. Update `src/lib/transfer-cost.ts` after each budget.
- Every form sends to WhatsApp (`wa.me`). Nothing is stored on a server.
- Animations are turned off for visitors who choose reduced motion on their device.
