# TemplateNest.io — Next.js App

The Productivity Resource Library — built AdSense-first per the blueprint in `../TemplateNest/`.

## Stack
- **Next.js 14** (App Router, SSG) · **React 18** · **TypeScript**
- **Tailwind CSS** for styling (design tokens in `tailwind.config.ts`)
- Zero database — content lives in typed data files under `lib/`

## Getting started
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static)
npm start        # serve the production build
```

## Project structure
```
app/
  layout.tsx              # header/footer, Organization + WebSite schema, global metadata
  page.tsx                # homepage (hero, featured, categories, tools, blog, newsletter)
  templates/              # hub, /[slug] detail, /category/[category]
  tools/                  # hub + /[slug] detail (interactive)
  blog/                   # hub + /[slug] article
  guides/ resources/ pricing/ about/ contact/
  privacy-policy/ terms/ disclaimer/ cookie-policy/ dmca/ sitemap/
  api/contact/route.ts    # working contact form endpoint (+ honeypot)
  robots.ts               # /robots.txt
  sitemap.ts              # /sitemap.xml (auto-includes all content)
  not-found.tsx           # custom 404
components/               # Header, Footer, Cards, FAQ, Breadcrumbs, Newsletter, JsonLd, tools/ToolRunner
lib/                      # site, categories, templates, tools, articles (typed data)
```

## SEO / AdSense features already wired
- Per-page `<title>`, meta description, canonical, Open Graph.
- JSON-LD: Organization, WebSite, BreadcrumbList, Article, CreativeWork (+AggregateRating), WebApplication, FAQPage, ContactPage.
- `robots.txt` (allows Mediapartners-Google/AdsBot) + dynamic `sitemap.xml`.
- All 6 legal pages written; Privacy & Cookie policies explicitly cover Google AdSense + DART cookie.
- Working contact form with honeypot + success/error states.
- Custom 404, breadcrumbs everywhere, mobile-responsive, fast static pages.

## How to add content
- **Template:** add an object to `lib/templates.ts` (auto-appears in hub, category, sitemap, detail page).
- **Tool:** add to `lib/tools.ts`; add an interactive UI in `components/tools/ToolRunner.tsx` keyed by slug.
- **Article:** add to `lib/articles.ts` (auto-appears in blog, guides, sitemap).

## Before applying to AdSense
Work through `../TemplateNest/09-ADSENSE-COMPLIANCE-MATRIX.md`. Key remaining content work:
grow to 40+ articles / 25+ templates / 10+ tools, wire real email delivery in `app/api/contact/route.ts`
(set `RESEND_API_KEY`), add real preview images, and build some traffic + social profiles.

## Contact form email delivery
`app/api/contact/route.ts` validates and accepts submissions today (logs in dev). To deliver email,
install a provider (e.g. `resend`), set `RESEND_API_KEY`, and uncomment the send block.
