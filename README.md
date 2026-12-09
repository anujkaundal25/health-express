# Health Express Ambulette — Next.js 3D Website

The 3D homepage design converted to **Next.js 15 (App Router, TypeScript)**. The content follows healthexpressambulette.com. The photos come from health-express-rho.vercel.app.

*Prepared by SEO Team — Rank Mantra*

## Run it
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```
`npm run dev` and `npm run build` first run `scripts/fetch-images.mjs`. That script downloads the fleet, hero and logo photos from the Vercel site into `public/images/`. Files that are already there are skipped. If a download fails, the build still runs and the site shows a fallback photo instead.

## Pages
| URL | Page |
|---|---|
| `/` | Home (3D hero) |
| `/about/` | About Us |
| `/services/` | All services |
| `/services/ambulette-services/` · `/private-medical-transportation/` · `/two-men-assist-over-stairs/` · `/medicaid-ambulette-service/` · `/wheelchair-handicapped-transportation/` · `/stretcher-services/` | Service pages |
| `/ambulette-service-brooklyn/` | Ambulette Service Brooklyn NY |
| `/south-brooklyn-ambulette/` | South Brooklyn |
| `/faq/` | F.A.Q. |
| `/contact/` | Contact Us |
| `/schedule/` | Schedule a ride (full form) |
| `/blog/` | Blog (posts in `components/data/blog.ts`) |
| `/driver-application/` | Apply as Driver (not in the sitemap on purpose) |

All URLs are lowercase and end in `/` (`trailingSlash: true`). Always link with the trailing slash so links match the canonicals and the sitemap.

The old camelCase URLs `/ambuletteService`, `/southBrooklyn` and `/driverForm` return a 301 to the new URLs. The site is a static export, so these redirects are in `public/.htaccess`, not in `next.config.mjs`. When you add a page or blog post, also add it to the uppercase-to-lowercase list in `.htaccess`.

## SEO and analytics notes
- **Blog posts:** set `publishedAt`, and bump `updatedAt` whenever you change a post. Both feed the visible byline, the BlogPosting schema and the sitemap `lastmod`.
- **GA4 (`G-HL92NE9D8K`):** loaded in `app/layout.tsx`. Events: `phone_call_click`, `whatsapp_click`, `sms_click` (any matching link, `components/shared/contact-tracking.tsx`); `generate_lead` (booking and contact forms, after a successful submit); `driver_application_submit`.
- **llms.txt:** `public/llms.txt`. Update it when services or URLs change.

## Where things are
| What | File |
|---|---|
| **All text, phone, address, FAQs, services, links** | `lib/site.ts` |
| Styles (gold/navy theme, 3D effects) | `app/globals.css` |
| SEO: title, meta, Open Graph, JSON-LD (MedicalBusiness + FAQPage) | `app/layout.tsx` |
| Page section order | `app/page.tsx` |
| 3D hero (parallax van, road reflections, rain canvas) | `components/Hero3D.tsx` |
| Loader, scroll progress, cursor glow, reveal, 3D tilt cards | `components/Effects.tsx` |
| Rotating 3D fleet photo ring | `components/FleetCarousel.tsx` |
| Forms (schedule, contact, driver application) | `components/Forms.tsx`, `components/ScheduleForm.tsx` |
| Form APIs | `app/api/book`, `app/api/contact`, `app/api/driver` |
| Inner-page 3D banner + breadcrumbs (visible trail + BreadcrumbList) | `components/shared/page-hero.tsx` |
| Trust bar (licences & credentials) | `components/shared/trust-bar.tsx` |
| Shared sections (services grid, call band, map, neighborhoods) | `components/Blocks.tsx` |
| sitemap.xml / robots.txt | `app/sitemap.ts`, `app/robots.ts` |

## Forms
- **Booking and contact forms:** submissions go directly to Web3Forms using the shared access key in `lib/web3forms.ts`. Failed submissions show the provider's error instead of being reported as successful.
- **Driver applications:** these include the license, SSN card and medical documents, so they are **never logged**. Set `FORMS_WEBHOOK_URL` in Vercel → Settings → Environment Variables to a Make.com or Zapier webhook that securely handles the documents (see `.env.example`). In production, driver applications are refused until this webhook is set, so no applicant's documents get lost.
- **Upload size:** Vercel limits a request to about 4.5 MB, so the form keeps the three documents under 4 MB in total.

## Deploy
### cPanel (static hosting)
This project is configured for static export. It does not need Node.js running on cPanel.

1. On your computer, run `npm ci` and then `npm run build`. The finished website is created in `out/`.
2. In cPanel, open **File Manager** and go to your domain's document root (usually `public_html/`; addon domains may use a different folder).
3. Upload **the contents of `out/`** into that document root, including `index.html` and the `_next/` folder. Do not upload the `out/` folder itself, or the site will be under `/out/` instead of at your domain.
4. For later updates, build again and upload the new `out/` contents, replacing the old files.

The forms submit directly to Web3Forms from the browser. A static cPanel deployment does not run Next.js API routes or other server-side code.

### Vercel
Push to GitHub and import the repo in Vercel. No other settings are needed.
