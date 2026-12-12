# ND MANAGEMENT website

Corporate website for ND MANAGEMENT, a manpower, recruitment and commercial services company in Bengaluru, Karnataka.

Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript (strict), Tailwind CSS 4, Motion for interface animation, and React Three Fiber for the hero's 3D scene.

> Read [docs/PLAN.md](docs/PLAN.md) first. It lists what the site is based on and **which client inputs are still outstanding** (presentation photos, logo, certificate scans and validity, official vision/mission wording, domain, email credentials).

## Getting started

Requires Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build (also type-checks) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit` | Type-check only |

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes, in production | Canonical URL without a trailing slash, e.g. `https://www.your-domain.com`. **Read at build time**, so redeploy after changing it. Used for canonical URLs, Open Graph, sitemap and structured data. On Vercel it falls back to the project's production domain; locally it defaults to `http://localhost:3000`. |
| `RESEND_API_KEY` | For the enquiry form | API key from [Resend](https://resend.com). Server-only. |
| `EMAIL_FROM` | For the enquiry form | Sender on the domain verified in Resend, e.g. `ND MANAGEMENT Website <enquiries@mail.your-domain.com>`. |
| `CONTACT_EMAIL` | Recommended | Inbox that receives enquiries (`ndmanagementhr@gmail.com`). Falls back to `contact.enquiryInbox` in `src/config/site.ts`. The public email shown on the site is `contact.email`. |

Without `RESEND_API_KEY` and `EMAIL_FROM`, the form still validates input, but submission returns "temporarily unavailable" and shows the phone number and email instead. Each enquiry is emailed with the subject "New Website Enquiry — ND MANAGEMENT", and Reply-To is set to the client's address. Credentials are read only on the server and are never sent to the browser. Nothing is stored in a database.

To use SMTP instead of Resend, replace the `fetch` call in `src/app/api/contact/route.ts` with an SMTP client such as Nodemailer. The validation and spam checks stay as they are.

## Project structure

```
src/
  app/                    one folder per route, plus api/contact, sitemap, robots, OG image, icon
  config/site.ts          company name, contact details, address, navigation, site URL
  data/                   all page content (services, projects, history, values, expertise,
                          presence, certifications, photos)
    generated/            Karnataka map paths (generated, do not edit by hand)
  components/
    layout/               Header, MobileNav, Footer, PageHero
    sections/             page sections composed by the routes
    presence/             Karnataka map (server-rendered SVG) and interactive markers
    three/                hero 3D scene, its static SVG fallback and loader
    contact/              enquiry form and contact details
    ui/                   design-system primitives (Container, Section, ButtonLink, Icon, Reveal, Gallery…)
  lib/                    SEO metadata, structured data, contact validation, rate limiting
scripts/build-karnataka-map.mjs   regenerates the map data
docs/PLAN.md              analysis, decisions and outstanding client inputs
```

Design tokens (colours, type scale, radii, shadows, container widths, motion) live in the `@theme` block of `src/app/globals.css` and are available as Tailwind classes (`bg-navy-900`, `text-h2`, `shadow-(--shadow-card)` and so on).

## Updating content

All text and data are in `src/config/site.ts` and `src/data/`. Pages update automatically.

- **Contact details, address, maps link:** `src/config/site.ts`.
- **WhatsApp link:** set `contact.whatsappNumber` in `src/config/site.ts` (digits only, with country code, e.g. `919XXXXXXXXX`) once the business number is confirmed. The link appears on the contact page.
- **Services:** `src/data/services.ts`. Services marked `featured` are shown as core services.
- **Projects:** `src/data/projects.ts`. Add only engagements the company can document; do not add dates or values that are not on record.
- **History, vision, mission, values, highlights:** `src/data/company.ts`. The vision, mission and values were written from the brief and should be replaced with the company's official wording.
- **Expertise areas:** `src/data/expertise.ts`. `projectSlugs` links an area to documented projects.
- **Presence map:** `src/data/presence.ts`. Each location needs a `district` that matches a name in the map data (Census 2011 names, e.g. `Bengaluru Urban`, `Dharwad`) and coordinates. Use one entry per place and add a `deployment` text only for figures that have been checked.

## Replacing photographs, logo and certificates

1. **Photographs.** Put optimised JPEG or WebP files (about 2000px on the long side) in `public/images/company/` or `public/images/projects/`. List them with `src`, descriptive `alt`, `width` and `height`:
   - office and team photos: `companyPhotos` in `src/data/media.ts` (shown on the home and about pages in place of the journey panel, plus a gallery on the about page)
   - project photos: the `images` array of a project in `src/data/projects.ts` (shown with a lightbox on the projects page)
2. **Logo.** Put the official logo in `public/brand/` (SVG preferred) and replace the typographic mark in `src/components/ui/Logo.tsx` with `next/image`. Replace `src/app/icon.svg` with the official favicon.
3. **Certificates.** In `src/data/certifications.ts`, add `image` (a scan in `public/images/certificates/`), `issuer` and `certificateScope` exactly as printed. Set `validUntil` (ISO date) **only after checking the certificate against the certification body's register.** The site shows "Valid until …" only while that date is in the future and otherwise offers a copy on request. It never presents an unverified or expired certificate as valid.

## Regenerating the map

```bash
curl -L -o /tmp/karnataka.geojson \
  https://raw.githubusercontent.com/udit-001/india-maps-data/main/geojson/states/karnataka.geojson
node scripts/build-karnataka-map.mjs /tmp/karnataka.geojson
```

## Behaviour notes

- **3D hero.** The server renders a static SVG of the scene. On screens at least 768px wide, with motion allowed and WebGL available, the WebGL scene loads after the page is idle and cross-fades in. It pauses when scrolled out of view. Phones, reduced-motion users and browsers without WebGL keep the SVG.
- **Animations.** Scroll reveals and the menu use Motion. `prefers-reduced-motion` is respected, and revealed content stays visible when JavaScript is off.
- **Spam protection.** The enquiry endpoint has a hidden honeypot field, a minimum fill time and a per-IP rate limit (5 per 10 minutes). The rate limiter is in memory, per server instance. For serverless or multi-instance hosting, back it with a shared store such as Upstash Redis.
- **SEO.** Per-page titles, descriptions and canonical URLs, Open Graph and Twitter tags, a generated OG image, `sitemap.xml`, `robots.txt`, and `EmploymentAgency` (LocalBusiness) and breadcrumb structured data.

## Deployment

Step-by-step instructions for Vercel, the custom domain, the Resend domain and the go-live checks are in [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).
