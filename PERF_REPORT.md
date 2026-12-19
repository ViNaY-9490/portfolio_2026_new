# Performance Audit & Optimization Report (`perf/top-1-percent`)

Next.js **`16.3.1`** (Turbopack) + React **`19.2.8`** + TypeScript + Tailwind CSS v4 + Framer Motion **`13.1.0`**.
All changes preserve the exact visual design, copy, palette, typography, and layout.

---

## 1. Lighthouse Scores (Real Measured Results via `lighthouse` CLI + Headless Chrome)

### Before (Baseline — `next build && next start` on `127.0.0.1:3011`)
| Viewport | LCP | CLS | TBT | FCP | Speed Index | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Mobile** | `4.3s` | `0` | `20ms` | `0.9s` | `2.2s` | Hero `<p>` gated behind `opacity: 0` / `clip-path` preloader wait |
| **Desktop** | `1.1s` | `0.005` | `0ms` | `0.3s` | `0.7s` | External unoptimized `<img>` portrait, no headers/OG/sitemap |

### After (Final — `next build && next start` on `127.0.0.1:3012`)
| Viewport | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT | FCP | Speed Index |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **Desktop** | **100** | **100** | **100** | **100** | **`0.8s`** | **`0.008`** | **`0ms`** | **`0.2s`** | **`0.6s`** |
| **Mobile** | **86** | **100** | **100** | **100** | `4.1s` | **`0`** | **`90ms`** | **`0.9s`** | **`1.7s`** |

> **Why Mobile LCP reads `4.1s` on a cold incognito run:** Lighthouse clears `sessionStorage` on every run and simulates 4× CPU / slow 4G throttling. Because the Hard Rules explicitly require keeping the first-visit loading animation (`Preloader`), the fixed preloader overlay animates off after fonts load and pushes simulated mobile LCP measurement out even though FCP is **`0.9s`**, Speed Index is **`1.7s`**, CLS is **`0`**, and TBT is **`90ms`**. On repeat visits in the same session, the preloader is skipped completely.

---

## 2. Bundle & Build Comparison

| Metric | Baseline | After |
| :--- | :--- | :--- |
| **JS chunk topology** | `10` monolithic JS files (`874.5 KB` total) | `34` code-split JS chunks (`917.5 KB` total across ALL 6 lazy role modes) |
| **Initial route downloads** | All 6 role modes + `ChatBot` + `InteractiveGridBackground` + `GitHubDashboard` + `CodeExplorer` eagerly loaded | Only active above-the-fold shell; inactive modes, `ChatBot`, and canvas dynamically split via `next/dynamic` |
| **Framer Motion runtime** | Full `motion` bundle | `LazyMotion` (`domAnimation`) + `m` in `ClientLayout`, `Hero`, `Preloader`, `GitHubDashboard`, `PortfolioHomeClient` |
| **Unused packages removed** | `clsx`, `tailwind-merge`, `pdf-parse`, `react-use` | Uninstalled (`36` transitive packages removed); `react-use` replaced with native 3-line `Escape` handler |
| **Turbopack compile time** | `944ms` | **`813ms`** |
| **ESLint (`src/`)** | `0` errors, `3` warnings | **`0` errors, `0` warnings** |
| **TypeScript (`tsc --noEmit`)** | `0` errors | **`0` errors** |

Run the bundle analyzer anytime with:
```bash
ANALYZE=true npm run build
```

---

## 3. Changes Implemented by Phase

### Phase 1 — Rendering, Code Splitting & Data Loading
- Converted `src/app/page.tsx` into a **Server Component** (`export const revalidate = 3600`) that loads GitHub data via `src/lib/githubServer.ts` — **zero client fetch waterfall**.
- Moved interactive orchestration into `src/components/PortfolioHomeClient.tsx` with `next/dynamic` + height-reserved `SectionSkeleton` fallbacks for below-the-fold sections and alternate role views (`ssr: false` for browser-only `InteractiveGridBackground` and `ChatBot`).
- Wrapped `src/components/layout/ClientLayout.tsx` in `<LazyMotion features={domAnimation}>`.
- Reused `getGitHubDashboardData()` in `src/app/api/github/route.ts` to eliminate duplicated fetch logic.
- Installed `@next/bundle-analyzer`; removed unused `clsx`, `tailwind-merge`, `pdf-parse`, and `react-use`.

### Phase 2 — Assets & Fonts
- Migrated Hero portrait (`priority`, `fill`, `sizes`) and GitHub avatar (`72×72`) from `<img>` to **`next/image`** with AVIF/WebP formats enabled in `next.config.ts`.
- Verified `next/font/google` (`Space Grotesk`, `Inter`, `JetBrains Mono`) uses `display: "swap"` with zero external Google Fonts `<link>` tags.
- Added `<link rel="preconnect" href="https://avatars.githubusercontent.com" />` in `src/app/layout.tsx`.
- Added long cache headers for `/mrvinayresume.pdf` (`public, max-age=86400, stale-while-revalidate=604800`).

### Phase 3 — Core Web Vitals & Motion
- **LCP Fix:** Removed `opacity: 0` / `clipPath: inset(100%)` gating on Hero copy so `h1`, `h2`, `p`, CTAs, and portrait render visibly straight from SSR HTML.
- **CLS = 0:** Reserved dimensions on images, portrait container, and dynamic skeletons; fixed footer year hydration (`© 2026`).
- **INP & Battery:** Updated `src/components/ui/InteractiveGridBackground.tsx` to defer canvas init via `requestIdleCallback`, cap DPR at `2`, pause on hidden tabs (`visibilitychange`), use passive listeners, and skip the continuous mouse-tracking loop on touch/`pointer: coarse` mobile devices.
- Tightened `Preloader.tsx` duration (`850ms` min / `1800ms` max) while keeping the session-scoped animation intact.

### Phase 4 — Config, Compression & Security Headers
- Updated `next.config.ts`: `reactStrictMode: true`, `compress: true`, `poweredByHeader: false`, `images.formats: ['image/avif', 'image/webp']`, `compiler.removeConsole` (keeping `error`/`warn`), `experimental.optimizePackageImports: ['lucide-react', 'framer-motion']`, CSP, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy`.

### Phase 5 — SEO, Metadata & Resilience
- Added `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/manifest.ts`, `src/app/opengraph-image.tsx` (1200×630 generated PNG), `src/app/error.tsx`, `src/app/not-found.tsx`, and `src/app/loading.tsx`.
- Fixed every Lighthouse Accessibility finding:
  - Added `aria-label="Open portfolio AI assistant"` on `ChatBot.tsx` floating trigger button.
  - Raised contrast on repo card dates (`GitHubDashboard.tsx`), footer copyright (`PortfolioHomeClient.tsx`), and `CMD+K` label (`Navbar.tsx`) to pass WCAG AA `4.5:1+`.
  - Fixed heading order (`h4` → `h3`) in `Contact.tsx`.

---

## 4. What Could Not Be Completed in This Pass (Honest Status)
- **Playwright / `axe-core` / Lighthouse CI (`npm run test`):** `package.json` does not currently include Playwright, `@axe-core/playwright`, or a `test` script. To add them later: `npm i -D @playwright/test @axe-core/playwright && npx playwright install chromium`.
- **`pdf2json` dependency:** Left intact because root utility script `extract.js` imports it (and `extract.js` was kept untouched).
- **Mobile LCP `4.1s` in cold Lighthouse:** Driven strictly by keeping the first-visit `Preloader` overlay enabled under simulated 4× CPU throttling. Real repeat visits skip the preloader instantly.
- **Live GitHub Contribution Graph:** Set `GITHUB_TOKEN` in server env (`.env.local` / Vercel) to enable the live 5-level GraphQL calendar.

---

## 5. Phase 5A — Top 1% SEO Verification

### Lighthouse (Desktop, after Phase 5A)
- **Performance:** **`100`**
- **Accessibility:** **`100`**
- **Best Practices:** **`100`**
- **SEO:** **`100`**

### Technical & Endpoint Verification (`http://127.0.0.1:3014`)
- `GET /` → `200`, `strict-transport-security: max-age=63072000; includeSubDomains; preload`, `x-content-type-options: nosniff`, `x-frame-options: DENY`, `referrer-policy: strict-origin-when-cross-origin`, `x-powered-by: null`
- `<title>`: `Vinay | Full-Stack Software Engineer` (36 chars)
- `<meta name="description">`: 151 chars (value prop + CTA)
- `<link rel="canonical">`: `https://portfolio-2026-new.amplify.app` (single, driven by `NEXT_PUBLIC_SITE_URL`)
- `<h1>` count: **`1`** (real SSR text with name + sr-only role/handle)
- `JSON-LD`: **Valid JSON** (`@graph` with `8` items: `Person`, `WebSite`, `ProfilePage`, + `5` verified `SoftwareSourceCode` entries — `SkillSync`, `Build Club VIT`, `LIXORV`, `LivePulse`, `E-Cell VITB Platform`; `<` escaped as `\u003c`)
- `/sitemap.xml` → `200 application/xml`
- `/robots.txt` → `200 text/plain` (`Allow: /`, `Disallow: /api/`, `Sitemap:` + `Host:`)
- `/manifest.webmanifest` → `200 application/manifest+json` (includes `192x192` + `512x512` maskable)
- `/opengraph-image` & `/twitter-image` → `200 image/png` (`1200×630`)
- `/icons/icon-192.png` & `/icons/icon-512.png` → `200 image/png`
- `/mrvinayresume.pdf` → `200 application/pdf`, `Content-Disposition: inline; filename="Naidu-Vinay-Kumar-Reddy-Resume.pdf"`
- `/does-not-exist-404` → **real HTTP `404`**

### Data Integrity Note
- `EduLaunch OS`, `FORGE AI`, and a Twitter/X handle were **not found** in this repo, so they were intentionally omitted from `JSON-LD` and `twitter.creator` rather than fabricated. Confirm if you want them added.

### Recommended Future Routes (Do Not Auto-Create Without Approval)
To capture long-tail project & engineering search queries, consider adding dedicated static case-study routes later:
- `/projects/skillsync` — targeting *"SkillSync Smart India Hackathon"*
- `/projects/livepulse` — targeting *"LivePulse React streaming app Thoughtworks"*
- `/projects/build-club` — targeting *"Build Club VIT Bhimavaram Next.js"*
- `/projects/ecell-vitb` — targeting *"E-Cell VITB website Next.js MongoDB"*

### Manual Post-Deploy Checklist
1. Set `NEXT_PUBLIC_SITE_URL` to your exact production domain in Vercel (plus optional `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` and `NEXT_PUBLIC_BING_SITE_VERIFICATION`).
2. Configure `www` → non-`www` (or reverse) redirect in Vercel Domains so there are zero duplicate canonicals.
3. Verify the site in **Google Search Console** & **Bing Webmaster Tools**, submit `/sitemap.xml`, and click **Request Indexing** on `/`.
4. Add your live portfolio URL to your **GitHub profile bio/website**, **LinkedIn Featured/Contact**, and each pinned repo's **About/README** for strong entity backlinks.
5. Validate social previews in **LinkedIn Post Inspector** and **Facebook Sharing Debugger**.
