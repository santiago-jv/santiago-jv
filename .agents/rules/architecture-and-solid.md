# Architecture & SOLID Rules (`santiago-jv`)

1. **Layered separation**:
   - `src/types/portfolio.ts`: Canonical TypeScript types and unions (`Locale`, `ThemeMode`, `SocialPlatform`).
   - `src/data/*.ts`: Bilingual structured content (`en` and `es` must always match key-for-key).
   - `src/services/`: Contact validation/security (`contact-service.ts`) and remote config (`remote-config.ts`).
   - `src/components/`: Reusable Astro UI components paired with CSS Modules (`*.module.css`).
   - `src/scripts/`: Progressive enhancement client scripts (minimal JS, reduced-motion safe).
   - `src/pages/`: Thin route wrappers and API endpoints (`/api/contact`).
2. **Security invariants**:
   - Never bypass Origin validation, CRLF header stripping, HTML escaping, honeypot checks, or per-IP rate limits in `src/services/contact-service.ts`.
   - Keep CSP headers in `vercel.json` aligned with all external scripts (including Cloudflare Web Analytics `static.cloudflareinsights.com`).
3. **SEO & AI Discovery**:
   - Keep `public/robots.txt`, `public/sitemap.xml`, `public/llms.txt`, and `public/llms-full.txt` synchronized when adding sections, stacks, or ecosystem URLs.
