# Infotech Core System — Marketing Website

SEO-first, fully responsive marketing site for **Infotech Core System**, a cloud SaaS core-banking platform for credit co-operative societies.

Built with Next.js 14 (App Router) and Tailwind CSS. Every page is statically pre-rendered.

## Run

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start
```

## Before going live

1. **Contact details**: edit `src/lib/site.ts` (phone, WhatsApp, email). They are placeholders now.
2. **Domain**: set `NEXT_PUBLIC_SITE_URL=https://your-domain` so canonicals, sitemap, OG and JSON-LD use it.
3. **Lead form** (optional): set `NEXT_PUBLIC_FORM_ENDPOINT` to a Formspree/Getform/API URL. Without it, the demo form opens WhatsApp with the enquiry pre-filled.
4. **Pricing**: the plans in `src/lib/content.ts` are indicative. Confirm them before launch.
5. Get the privacy policy reviewed.

## Content

All copy lives in `src/lib/content.ts`: modules, solutions, FAQs, plans and features. Add a module or solution there and its page, sitemap entry and links are generated automatically.

## SEO built in

- Unique title, description and canonical for every page; Open Graph and Twitter cards; a generated OG image
- JSON-LD: Organization, WebSite, SoftwareApplication, FAQPage and BreadcrumbList
- `sitemap.xml`, `robots.txt`, web manifest
- Semantic HTML (one H1 per page, landmarks, skip link), zero-JS FAQ accordions, no layout-shifting images
- Keyword-targeted landing pages per module (e.g. `/modules/gold-loan-software`) and segment (e.g. `/solutions/multi-state-credit-cooperative-society`)
