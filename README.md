# WebMart Website

Production-ready static website for **WebMart**, built with Next.js (App Router, static export), TypeScript, Tailwind CSS v4, Framer Motion, and Lucide icons.

This website itself needs **no backend, database, login, or API routes**. Contact buttons open pre-filled WhatsApp, `mailto:`, Gmail compose, `tel:`, or clipboard copy actions directly in the visitor's browser.

---

## Quick Editing Guide

All key content is stored in plain TypeScript files so you can update everything without touching layout code:

- **Business details, phone, WhatsApp, email, city, domain, socials:** [`site.config.ts`](./site.config.ts)
- **4 Build levels & comparison table:** [`src/data/build-levels.ts`](./src/data/build-levels.ts)
- **16 Website types:** [`src/data/website-types.ts`](./src/data/website-types.ts)
- **12 Extra features:** [`src/data/features.ts`](./src/data/features.ts)
- **16 Businesses served:** [`src/data/businesses.ts`](./src/data/businesses.ts)
- **Concept work cards:** [`src/data/work-concepts.ts`](./src/data/work-concepts.ts)
- **How it works steps:** [`src/data/process.ts`](./src/data/process.ts)
- **FAQ items:** [`src/data/faq.ts`](./src/data/faq.ts)

Before deploying to your real domain, update `siteUrl` in `site.config.ts` so `sitemap.xml`, `robots.txt`, and canonical Open Graph URLs match your live domain.

---

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

To verify types, lint, and generate the static export in `out/`:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

You can preview the exact exported static site locally with:

```bash
npx serve out
```

---

## Deploy Free on Cloudflare Pages

1. Push this project to a GitHub or GitLab repository.
2. Open the Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select your repository and configure:
   - **Framework preset:** `None` (or `Next.js (Static HTML Export)`)
   - **Build command:** `npm run build`
   - **Build output directory:** `out`
   - **Environment variable:** `NODE_VERSION` = `22` (or `20`)
4. Click **Save and Deploy**. Every push to your main branch will automatically rebuild and publish the static `out/` folder.

> Note: `public/_headers` is already included for security headers and immutable static asset caching on Cloudflare Pages.

---

## Deploy Free on Netlify

1. Push this project to GitHub, GitLab, or Bitbucket.
2. Open Netlify → **Add new site** → **Import an existing project**.
3. Select your repository and configure:
   - **Build command:** `npm run build`
   - **Publish directory:** `out`
4. Click **Deploy site**.

Alternatively, deploy the `out/` folder directly with the Netlify CLI or drag-and-drop:

```bash
npm run build
npx netlify-cli deploy --prod --dir=out
```

> Note: `public/_headers` works natively on Netlify as well.

---

## Pages Included

- `/` — Home (hero, animated code-built browser & phone mockup cycling Shop/Restaurant/Clinic/Admin, scrolling strip of businesses, 4-step build staircase, comparison table/cards, website types, extra features, interactive **Demo** admin panel, 5-step process, **Concept** work preview, FAQ, final CTA)
- `/services/` — Filterable & searchable catalog of all build levels, website types, and extra features
- `/plan/` — 5-step interactive website planner with live summary and WhatsApp / Email / Gmail / Copy actions (nothing is stored)
- `/work/` — Filterable gallery of original **Concept** interface designs with detail previews
- `/about/` — Plain-English overview of how WebMart works
- `/contact/` — Large direct WhatsApp, Email (`mailto:`, Open in Gmail, Copy), and Mobile (`tel:`) cards plus a quick message builder
