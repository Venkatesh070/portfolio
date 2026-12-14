# SEO Audit — thanneeru.in

**Date:** 14 December 2026  
**Stack:** Next.js 16.5.1 (App Router, TypeScript), Vercel  
**Preferred canonical domain:** `https://thanneeru.in`

## 1. Current route inventory

| Route | Purpose | Metadata today |
| --- | --- | --- |
| `/` | Homepage | Title/description still RN/Flutter-led |
| `/works` | Interactive portfolio gallery | Present + canonical |
| `/projects/[slug]` | Case studies (13 projects) | Present + canonical |
| `/contact` | Enquiry form | Present + canonical |
| `/privacy` | Privacy policy | Present + canonical |
| `/terms` | Terms of use | Present + canonical |
| `/api/*` | Contact, analytics context, cron | Correctly non-indexable via robots |
| `/sitemap.xml` | MetadataRoute sitemap | Exists |
| `/robots.txt` | MetadataRoute robots | Exists |

**Missing recommended public pages:** `/about`, service/skill landing pages, and a crawlable `/projects` index (gallery lives at `/works` only).

## 2. Findings (problems)

### P0 — Brand positioning mismatch
- `site.title` is still `Venkatesh Thanneeru | React Native & Flutter Developer`.
- Homepage description focuses on RN/Flutter showcase language.
- Hero role line: `MOBILE & WEB DEVELOPER`; résumé card still says “Freelance Mobile & Web Developer”.
- Open Graph image copy still leads with freelance mobile & web wording and RN/Flutter-first stack chips.
- Target brand is **Web & Mobile App Developer**, not a single-framework specialist.

### P0 — Root layout canonical inheritance risk
- `app/layout.tsx` sets `alternates.canonical: "/"`.
- Pages without their own canonical can inherit the homepage canonical (duplicate-content risk). Prefer per-page canonicals only.

### P1 — Structured data gaps
- `JsonLd.tsx` has Person + ProfessionalService only.
- Missing: `WebSite`, page-level `WebPage`, `BreadcrumbList`.
- Person `jobTitle` uses outdated role string.
- No `@id` linking between entities.
- FAQ content exists on the homepage but is not exposed as FAQPage schema (optional, truthful only).

### P1 — Sitemap completeness
- Public service/about pages do not exist yet, so they are absent.
- No `lastModified` values.
- `/works` included; no `/projects` index.

### P1 — Domain consistency
- Code prefers `https://thanneeru.in` in production builds (good).
- No application-level redirect from `www.thanneeru.in` → apex (should be added in Next config; DNS/Vercel also needed manually).
- Trailing-slash policy relies on Next defaults (no trailing slash) — keep consistent.

### P2 — Content / discoverability
- Homepage H1 is stylized `VENKATESH` lettering; supporting copy exists but brand phrase “Web & Mobile App Developer” is underused in indexable text.
- Brand avatar images use empty `alt` in places.
- Several project `technologies` arrays are empty even when platforms are known — weak for case-study SEO.
- No `llms.txt` for AI crawlers.
- No Search Console / Bing verification metadata hooks.

### P2 — Analytics
- Firebase Analytics (GA4) already tracks page views, CTAs, project views, enquiry success/errors.
- Resume download links are not explicitly tagged for analytics.
- Outbound LinkedIn/GitHub/WhatsApp links do not append UTM parameters.
- No duplicate analytics package — keep Firebase only.

### P2 — Performance notes (do not redesign)
- Multiple Google fonts + Mona Sans variable are loaded; leave as-is unless a clear LCP issue is proven.
- Portfolio gallery uses `<img>` for hover/stack UX; `next/image` is used on Hero and ProjectCard.
- Firebase Analytics is client-side (expected).

### What is already solid
- Single `sitemap.ts` / `robots.ts` (no duplicates).
- Production `getSiteUrl()` rejects localhost and `*.vercel.app`.
- Security headers in `next.config.ts`.
- Project case studies have unique metadata, summaries, problems, and approaches.
- Contact, works, privacy, terms already have page-level canonicals.
- Skip link, `lang="en"`, and semantic landmarks exist.

## 3. Proposed changes (no duplicate systems)

1. Reposition global `site` metadata and OG image to **Web & Mobile App Developer**.
2. Harden Metadata API: per-page titles/descriptions/canonicals; remove root-only homepage canonical from layout.
3. Expand JSON-LD graph: Person, WebSite, ProfessionalService, page BreadcrumbList/WebPage; optional FAQPage on home.
4. Add useful original pages: `/about`, `/projects`, and development service pages with real content (no keyword stuffing).
5. Update sitemap with new public URLs + `lastModified`.
6. Add www → apex redirect in Next config.
7. Add `public/llms.txt`, verification env hooks, UTM helpers, resume analytics ids.
8. Light homepage copy/alt improvements without changing layout or animations.
9. Document GSC/Bing/manual DNS steps; do not claim ranking wins.

## 4. Implementation priorities

| Priority | Item |
| --- | --- |
| P0 | Brand strings, metadata, canonical strategy, OG image |
| P0 | Structured data refresh |
| P1 | New SEO pages + sitemap |
| P1 | www redirect + robots/verification hooks |
| P2 | llms.txt, UTM helpers, resume tracking, footer/nav links |
| P2 | Docs: audit (this file) + implementation report |

## 5. Out of scope / manual

- GoDaddy DNS apex/`www` records (document only).
- Vercel domain primary setting (document only).
- Google Search Console / Bing property verification clicks.
- Inventing awards, reviews, ratings, or unverified social URLs.
- Redesigning animations or visual system.
- Committing secrets or auto-pushing to production.
