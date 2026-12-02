# Sistahs With Ausome Children (SWAC)

New website for **SWAC**, a women-led 501(c)(3) supporting Black and Brown mothers
raising children with autism. Replaces the GoDaddy builder site at
sistahswithausomechildren.org.

Stack: **Next.js 16 (App Router) · Tailwind CSS v4 · Motion · Lenis · TypeScript**

## Design language
- Palette: ivory, cream, blush, dusty rose, maroon and night (tokens in `src/app/globals.css`)
- Type: Cormorant Garamond (display), Jost (body), Allura (script accents), Fredoka (wordmark)
- Motion: preloader, custom cursor, magnetic buttons, scroll-driven word morph, scroll-drawn heart,
  parallax chapters, tabbed programs, drag rails, counters, marquee bands
- `components/art.tsx` renders art-directed poster compositions in the brand palette.
  Pass `src="/images/…jpg"` to any `ArtFrame` to swap in real photography with identical framing.

## Pages
| Route | What |
|---|---|
| `/` | Hero, Alone→A village morph, story chapters, tabbed programs, resource split, voices, Social Club panel, impact counters, events rail, shop rail, journal, donate strip |
| `/about` | Story, mission, values |
| `/programs` | Six programs with anchor links |
| `/resources` | Searchable + categorized autism resource directory |
| `/events` | Event listing with inline registration |
| `/board` | Board of directors with bios |
| `/donate` | Interactive giving widget, one-time or monthly |
| `/get-involved` | Volunteer, partner and sponsor forms |
| `/blog`, `/blog/[slug]` | News and posts |
| `/shop` | Shop grid (Stripe checkout, or Shopify when configured) |
| `/social-club` | Membership tiers, signup, member benefits |
| `/members`, `/members/login` | Members-only area (signed cookie session) |
| `/contact` | Contact form, details, 988 crisis note |

## Images
All photography and the logo come from the client's previous website
(`sistahswithausomechildren.org`), recovered from its GoDaddy asset bundle and
optimised here:

- `public/images/*.webp` - optimised images used by the site
- `public/images/originals/` - reserved for untouched originals
- `content-source/` - the 16 source files actually used (not deployed)

Two derived assets matter:
- `logo-mark.webp` / `logo-mark-light.webp` - the real SWAC wordmark with the white
  background removed, for light and dark surfaces.
- Photos ending in `-night`, `-maroon`, `-blush` or `-cream` are transparent
  cutouts composited onto the brand colour behind them, so they blend seamlessly.

Swap any image by dropping a same-named WebP into `public/images`.

## Content
Everything lives in **`src/lib/site.ts`** (events, board, resources, products, posts, membership, programs).
No component edits needed to change copy.

## Payments and integrations (env vars)
| Var | Effect |
|---|---|
| `STRIPE_SECRET_KEY` | Enables real checkout: donations (one-time + monthly), memberships, shop |
| `NEXT_PUBLIC_SHOPIFY_URL` | Routes every shop Buy button to the live Shopify store |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Emails form submissions |
| `MEMBER_ACCOUNTS` | `email:password,email2:password2` for members-area logins |
| `SESSION_SECRET` | Signs member sessions (set before launch) |
| `NEXT_PUBLIC_SITE_URL` | Canonical domain for SEO and sitemap |

Without Stripe the site runs in preview mode and charges nothing.
Preview member login: **preview@swac.org / swac-preview**.

## Run
```bash
npm install
env -u NODE_ENV npm run dev   # http://localhost:3000
```
Unset `NODE_ENV` if your shell exports `production`; Next dev needs it unset.

## Still needed from Simone
- Real photography (hero, founders, community, events) to replace the art frames
- Confirmed board members and bios (src/lib/site.ts)
- Real event dates, shop products and prices
- Membership pricing approval
- Inbox address, Stripe or Zeffy account, Shopify store
- SEO: confirm final domain in `site.url`
