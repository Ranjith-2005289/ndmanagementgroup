# ND MANAGEMENT website — Phase 1 analysis and plan

## 1. Repository and asset audit (11 Dec 2026)

| Item | Finding |
| --- | --- |
| Existing code | None. The project folder was empty, so there was nothing to preserve. |
| Stack chosen | Next.js 16 (App Router, `cacheComponents`), React 19, TypeScript strict, Tailwind CSS 4. |
| Company presentation (PPTX) | **Not available.** It was not in the project folder or elsewhere on the development machine. |
| Logo, photographs, certificate scans | **Not available** (they would come from the presentation). |
| Source of facts used | The written brief only: company name, contact details, address, Dec 2017 founding, office relocation history, service list, product examples, the four named public-sector engagements and the two ISO standards. |

### Consequences of the missing presentation

- No photograph, logo or certificate image is shown. Every component that would show one accepts an optional image and renders a designed, non-photographic panel when none is configured. Adding the real assets is a data change (see `README.md`).
- Certificates are listed by standard, without validity dates or a "valid" status, because validity cannot be verified.
- The presence map marks only locations that the documented engagements establish (Bengaluru, and Hubballi-Dharwad for HDMC). District staffing figures from the presentation are not shown.
- Vision, mission and value statements are written from the brief and are marked in `src/data/company.ts` for replacement with the presentation's wording.
- The WhatsApp link is turned off until a business number is confirmed.

## 2. Architecture

```
src/
  app/                    routes: / about services expertise projects presence certifications contact
    api/contact/route.ts  enquiry endpoint (validation, spam checks, Resend)
    sitemap.ts robots.ts opengraph-image.tsx icon.svg not-found.tsx template.tsx
  config/site.ts          company identity, contact details, navigation, site URL
  data/                   all page content as typed data (services, projects, history, ...)
    generated/            pre-projected Karnataka map (scripts/build-karnataka-map.mjs)
  components/
    layout/               Header, MobileNav, Footer, PageHero
    ui/                   Container, Section, SectionHeading, ButtonLink, Icon, Reveal, Lightbox
    sections/             reusable page sections (Services grid, Why choose, Projects, Presence, CTA, ...)
    three/                Hero scene (React Three Fiber), lazy-loaded with an SVG fallback
    contact/              Contact form and contact details
  lib/                    seo helpers, structured data, contact validation, rate limiting
```

Pages compose sections and read data. No page holds content inline.

## 3. Design system

- Colours (revised at the client's request from the original blue/orange): navy `#0D2240`, blue `#1F5AA6`, gold accent `#C9A13B` (`#7F6316` for small text), background `#F6F8FB`, text `#14243A`, muted `#5B6B80`. Every text pairing meets WCAG AA. The accent tokens are named `accent-*`, so a future palette change only touches the `@theme` block in `src/app/globals.css`, plus the few literal colours in the 3D scene, its SVG fallback, the OG image and the favicon.
- Type: Plus Jakarta Sans for headings, Inter for body text, both self-hosted through `next/font`.
- Tokens for spacing, radius (small; no oversized rounded cards), shadows, container widths and motion durations are defined in `src/app/globals.css` (`@theme`).
- Visual language: navy page headers with a fine grid and a gold accent line, white content sections, small-radius cards with hairline borders.

## 4. Animation and 3D

- Hero: a React Three Fiber network of connected nodes with a few floating geometric forms. It is lazy-loaded on the client, pauses when off-screen, caps device pixel ratio, and is skipped on small screens, with reduced motion, or without WebGL. In those cases a static SVG version of the same composition is shown, and that SVG is also what the server renders, so there is no layout shift.
- Elsewhere: Motion (`motion/react`, the Framer Motion successor) for scroll reveals, the mobile menu and page fade-ins. `MotionConfig reducedMotion="user"` honours the user's setting.
- Service icons are hand-drawn SVGs on layered tiles rather than additional WebGL canvases, to keep one canvas per page at most.

## 5. Contact form

Shared validation (client and server), honeypot field, minimum fill-time check, per-IP rate limit, and delivery through the Resend HTTP API with `RESEND_API_KEY`, `EMAIL_FROM` and `CONTACT_EMAIL`. Without credentials the endpoint answers 503 and the form shows the phone and email instead.

## 6. Outstanding inputs from the client

1. The company presentation (PPTX), for photographs, logo, certificate scans and district data.
2. Current validity of the ISO 9001:2015 and ISO 45001:2018 certificates.
3. Official vision, mission and values wording.
4. Production domain (for canonical URLs and the sitemap).
5. WhatsApp business number, if a WhatsApp link is wanted.
6. A Resend account and verified sending domain, or SMTP details.
