# Google SEO API Audit Report: flamecalculator.in

> **Generated:** September 24, 2026  
> **Target Domain:** `https://www.flamecalculator.in/`  
> **Credential Level:** Tier 1 (API Key + Google Cloud Service Account `questionbodh-seo`)  
> **Data Sources:** Google Search Console API v3/v1, PageSpeed Insights API v5, Chrome User Experience Report (CrUX 28-day Field Data)

---

## 1. Executive Summary

| Category | Status | Key Metric / Score | Assessment |
|---|---|---|---|
| **Lighthouse Desktop** | 🟢 GOOD | 99% Perf / 90% A11y / 96% Best Practices / 100% SEO | Exceptional lab performance |
| **Lighthouse Mobile** | 🟡 ACCEPTABLE | 73% Perf / 90% A11y / 96% Best Practices / 100% SEO | Needs optimization for mobile devices |
| **Core Web Vitals (CrUX Field)** | 🔴 POOR | Overall: **SLOW** (Failed due to CLS 0.54) | **Critical fix needed** (Google standard $\le 0.10$) |
| **Search Console Traffic (28d)** | 🟢 ACTIVE | **388 Clicks** / **9,796 Impressions** | Avg CTR 3.96%, Avg Position 8.36 |
| **Indexation Status** | 🟢 PASS | Submitted and indexed, Mobile Googlebot | Canonical clean, 0 crawl errors |
| **Sitemaps** | 🟢 HEALTHY | `sitemap.xml` with 18 URLs | 0 errors, crawled daily |

---

## 2. Core Web Vitals (Real Chrome User Experience - CrUX Field Data)

CrUX data represents real 28-day 75th percentile (p75) measurements from actual Chrome mobile visitors:

| Metric | CrUX p75 Value | Target Threshold | Traffic Light | Status |
|---|---|---|---|---|
| **Cumulative Layout Shift (CLS)** | **0.54** | $\le 0.10$ | 🔴 POOR | **FAILS CWV** - Heavy layout shifts on mobile |
| **Interaction to Next Paint (INP)** | **290 ms** | $\le 200$ ms | 🟡 NEEDS IMPROVEMENT | Input delay on click/tap interactions |
| **First Contentful Paint (FCP)** | **1,829 ms** | $\le 1,800$ ms | 🟡 NEEDS IMPROVEMENT | Marginally above good threshold |
| **Largest Contentful Paint (LCP)** | **1,825 ms** | $\le 2,500$ ms | 🟢 GOOD | Main content renders quickly |
| **Time to First Byte (TTFB)** | **561 ms** | $\le 800$ ms | 🟢 GOOD | Next.js server/edge response is fast |

### Primary Root Causes for Mobile CLS (0.54):
1. **Dynamic Ad Injection (Adsterra)**:
   - Native ad slot 1 (`format="native"`, eager loaded) and mid-content banners render without rigid aspect-ratio or reserved min-height matching final ad sizes.
   - When the ad iframe/content loads asynchronously, it shifts subsequent content blocks downward by 200–350px.
2. **Dynamic Calculator Result Rendering**:
   - The result panel mounts conditionally into the DOM right below the input inputs, causing an immediate downward push to all content below the fold.

---

## 3. Google Search Console Performance (Last 28 Days)

- **Total Clicks:** 388
- **Total Impressions:** 9,796
- **Average CTR:** 3.96%
- **Average Position:** 8.36

### Top Performing Queries

| Query | Clicks | Impressions | CTR | Position | Strategy |
|---|---|---|---|---|---|
| `flames game` | 107 | 786 | 13.61% | 4.12 | Defend position; target Top 3 |
| `flames calculator` | 102 | 3,408 | 2.99% | 5.59 | **#1 Opportunity**; low CTR for pos 5.6 |
| `flames` | 24 | 368 | 6.52% | 13.44 | High intent broad term |
| `flames website` | 17 | 194 | 8.76% | 5.51 | Strong branded intent |
| `friendship quiz for whatsapp` | 15 | 143 | 10.49% | 5.85 | High CTR niche tool |
| `flames online` | 10 | 200 | 5.00% | 8.23 | Move into Top 5 |
| `flames calculate` | 2 | 947 | **0.21%** | 6.61 | **High impression anomaly**; fix snippet CTR |

### Top Organic Pages

| URL | Clicks | Impressions | CTR | Position |
|---|---|---|---|---|
| `https://www.flamecalculator.in/` | 320 | 7,937 | 4.03% | 6.78 |
| `/friendship-quiz-for-whatsapp` | 39 | 389 | 10.03% | 8.14 |
| `/name-compatibility-game` | 15 | 518 | 2.90% | 7.32 |
| `/flames-calculator-guide` | 8 | 489 | 1.64% | 16.52 |
| `/name-matching-for-marriage` | 3 | 80 | 3.75% | 35.14 |
| `/true-love-test-on-paper` | 3 | 129 | 2.33% | 17.63 |

---

## 4. URL Inspection & Technical Indexation

- **Inspected URL:** `https://www.flamecalculator.in/`
- **Coverage Status:** `Submitted and indexed`
- **Robots.txt:** `ALLOWED`
- **Indexing State:** `INDEXING_ALLOWED`
- **Googlebot User-Agent:** `Googlebot Smartphone`
- **User Canonical:** `https://www.flamecalculator.in/`
- **Google Canonical:** `https://www.flamecalculator.in/` (100% matched)
- **Rich Results Status:** `PASS` (Breadcrumbs, WebSite, Organization, SearchAction)
- **Sitemap Status:** `https://www.flamecalculator.in/sitemap.xml` with 18 URLs; 0 errors, 0 warnings.

---

## 5. Strategic High-Impact Recommendations

### Priority 1: Fix Mobile CLS to Pass Core Web Vitals (Direct Ranking Factor)
1. **Ad Containers Aspect Ratio & Space Reservation**:
   - Reserve explicit CSS `min-height` and `contain-intrinsic-size` on ad containers (`.adsterra-slot`).
   - For native ad slots, reserve fixed height (e.g. `min-h-[280px]` or `aspect-[300/250]`) so layout doesn't shift when scripts populate.
2. **Calculator Result Stabilization**:
   - Provide a smooth placeholder or dedicated result container height so button execution doesn't violently shift the page.

### Priority 2: Capitalize on Quick-Win Queries
1. **Optimize `flames calculator` (3,408 impressions, Pos 5.59, 2.99% CTR)**:
   - Enhance the title and meta snippet to highlight instant calculation + percentage match.
   - Pushing from position 5.6 to top 3 typically increases CTR from ~3% to 12%+, yielding ~300+ additional clicks/month.
2. **Fix `flames calculate` (947 impressions, Pos 6.61, 0.21% CTR)**:
   - Include direct action triggers in the meta description: *"Calculate your FLAMES score instantly in 1 click..."*
3. **Internal Linking**:
   - Add contextual contextual internal links from high-ranking pages (`/`, `/friendship-quiz-for-whatsapp`) to `/flames-calculator-guide` and `/how-to-play-flames` to lift them into the top 10.

---

## 6. Implemented Fixes & Resolution Log (September 2026)

| Issue | Target Metric | File(s) Modified | Resolution Details |
|---|---|---|---|
| **Mobile CLS = 0.54** | $\le 0.10$ (Good) | `app/components/AdsterraAd.tsx`, `app/page.tsx` | 1. Added strict CSS dimension reservations (`contain: strict`, `contain-intrinsic-size`, `aspect-ratio`).<br>2. Added viewport breakpoint guard to prevent `window.atOptions` collisions and ghost loading of desktop ads on mobile screens.<br>3. Removed `eager` loading from below-fold native ad to prevent initial paint layout shifts. |
| **Mobile INP = 290 ms** | $\le 200$ ms (Good) | `app/components/Calculator.tsx` | 1. Deferred synchronous audio playback and confetti rendering (`setTimeout`/rAF) off the immediate click paint frame.<br>2. Added `min-h-[460px]` to calculator card container to stabilize vertical layout during simulation transitions. |
| **Low CTR on `flames calculate` (0.21%) & `flames calculator` (2.99%)** | 8% - 12%+ CTR | `app/page.tsx`, `app/layout.tsx` | Updated primary `<title>` to: *"FLAMES Calculator: Calculate FLAMES Online & Love Test by Name"* and meta description with high-action intent keywords. |
| **Underperforming Indexed Pages (`/how-to-play-flames`, `/flames-full-form`)** | Top 10 SERP ranking | `app/components/Hero.tsx` | Added direct homepage hero anchor links to pass link authority and improve crawl depth for secondary guides. |

