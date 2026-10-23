# Master SEO Architecture & Expansion Plan (15-Year Veteran SEO Blueprint)

**Target Domain:** `https://www.flamecalculator.in/`  
**Current Baseline (Last 28 Days):** 2,847 Clicks | 101,005 Impressions | 2.82% CTR | Avg Position 6.3  
**Primary Goal:** Scale from 100k to 500k+ impressions and capture high-volume, low-KD keywords without risking or cannibalizing current Top 5 rankings.  
**Frameworks Enforced:** `/seo-plan`, `/seo-content`, `/seo-geo`, `/ponytail` (Zero-bloat, direct-intent architecture).

---

## 1. Golden Rules of Defense: "Never Drop an Existing Ranking"

Before adding any new tools or articles, we must establish **Negative Keyword Isolation**. A senior SEO mistake is launching a new page with terms your homepage already dominates.

### Existing Baseline Assets (DO NOT TOUCH THEIR TARGET QUERIES):
1. **Homepage (`/`)**:
   - Dominates: `flames calculator` (pos 5.4, 32.1k imp), `flames` (pos 8.2, 15.3k imp), `flames calculate` (pos 4.7, 11.8k imp), `flames game` (pos 6.2, 7.3k imp).
   - **Protection Rule:** No new page may use `flames calculator` or `flames game` as its Primary H1 or Title keyword. All new pages link back to `/` with the exact anchor `FLAMES calculator`.
2. **Viral Quiz Page (`/friendship-quiz-for-whatsapp`)**:
   - Dominates: `friendship quiz for whatsapp` (pos 7.5, 746 imp, 10.05% CTR), `friendship dare quiz`.
   - **Protection Rule:** Keep this intact as an independent viral engagement loop.
3. **Cannibalization Fix Required Immediately:**
   - **Problem:** `/about` has 1,470 impressions at position 9.6 cannibalizing `/flames-full-form` (position 6.6, 1,962 impressions) for `flames full form`.
   - **Fix:** Remove H2 and definitional paragraphs of "Full form of FLAMES" from `/about`. Consolidate all entity definitions exclusively onto `/flames-full-form`, and add a canonical anchor link from `/about` -> `/flames-full-form`.

---

## 2. Master Anti-Cannibalization Matrix & Rules

To prevent Google algorithm confusion:
- **Rule 1 (Max 3 Keywords/Page):** Exactly 1 Primary, 1 Secondary, and 1 Semantic/LSI keyword per URL.
- **Rule 2 (Intent Exclusivity):** Two URLs can never share the same primary keyword or search intent.
- **Rule 3 (Strict Character Limits):**
  - **SEO Title:** 50 – 60 characters (prevents truncation on desktop & mobile).
  - **Meta Description:** 145 – 155 characters (contains primary keyword + call to action).
  - **Body Keyword Placement:** Primary keyword in H1, first 80 words, one H2, and natural body density (1.2–1.8%).

---

## 3. High-Growth Tool Portfolio & Folder Architecture

Based on the Semrush dataset in `keywords.txt` and verified low-KD gaps:

```text
app/
├── (Existing Core Protected Pages)
│   ├── page.tsx                                  --> [/] FLAMES Calculator (Core)
│   ├── flames-full-form/page.tsx                 --> [/flames-full-form]
│   ├── how-to-play-flames/page.tsx               --> [/how-to-play-flames]
│   ├── true-love-test-on-paper/page.tsx          --> [/true-love-test-on-paper]
│   └── friendship-quiz-for-whatsapp/page.tsx     --> [/friendship-quiz-for-whatsapp]
│
├── flames-percentage-calculator/                 --> [TOOL 1] FLAMES Percentage Meter
│   ├── page.tsx
│   └── (Spokes)
│       ├── love-calculator-flames/page.tsx
│       ├── love-percentage-by-name/page.tsx
│       └── games-like-flames/page.tsx
│
├── lucky-number-calculator/                      --> [TOOL 2] Mulank & Lucky Number Tool
│   ├── page.tsx
│   └── (Spokes)
│       ├── how-to-find-lucky-number/page.tsx
│       ├── bhagyank-calculator-by-dob/page.tsx
│       └── what-is-my-mulank/page.tsx
│
├── lucky-name-numerology-calculator/             --> [TOOL 3] Chaldean/Vedic Name Numerology
│   ├── page.tsx
│   └── (Spokes)
│       ├── numerology-name-correction/page.tsx
│       ├── chaldean-numerology-chart/page.tsx
│       └── numerology-name-calculator-tamil/page.tsx
│
├── mobile-number-numerology-calculator/          --> [TOOL 4] Phone Number Numerology Tool
│   ├── page.tsx
│   └── (Spokes)
│       ├── lucky-mobile-number-numerology/page.tsx
│       ├── business-phone-number-numerology/page.tsx
│       └── vehicle-number-numerology/page.tsx
│
└── d9-navamsa-chart-calculator/                  --> [TOOL 5] Vedic Marriage D9 Chart Tool
    ├── page.tsx
    └── (Spokes)
        ├── navamsa-chart-meaning/page.tsx
        ├── d9-chart-spouse-prediction/page.tsx
        └── d10-chart-calculator/page.tsx
```

---

## 4. Master Tool & Spoke Blueprint Overview

| Tool Cluster | Folder Route | Monthly Search Vol (KD) | Primary Value Proposition |
| :--- | :--- | :---: | :--- |
| **Tool 1: FLAMES Percentage** | `/flames-percentage-calculator` | 4,500 (KD 11–13) | Converts FLAMES letter elimination into an authentic % affinity meter. |
| **Tool 2: Lucky Number & Mulank** | `/lucky-number-calculator` | 7,400 (KD 4–10) | Date-of-birth reduction algorithm giving Mulank, Bhagyank, and lucky numbers. |
| **Tool 3: Lucky Name Numerology** | `/lucky-name-numerology-calculator` | 33,000 (KD 11–44) | Dual Chaldean + Pythagorean name letter analyzer with name correction suggestions. |
| **Tool 4: Mobile Numerology** | `/mobile-number-numerology-calculator` | 9,000 (KD 33–36) | 10-digit SIM sum analyzer identifying friendly numbers and career/love vibration. |
| **Tool 5: D9 Navamsa Chart** | `/d9-navamsa-chart-calculator` | 26,000 (KD 5–15) | Divisional astrological D9 calculator for spouse characteristics and marriage timing. |

---

## 5. Generative Engine Optimization (GEO) & AI Overview Protocols

Every new tool and supporting article must adhere to the 2026 AI Search citation criteria:
1. **The 140-Word Answer Capsule:**
   - Immediately under the H1, include a standalone 134–160 word summary block answering the core question.
   - 44% of AI citations (Google AI Overviews and ChatGPT Search) extract from this top 30% area.
2. **Data Tables & Structured Logic:**
   - Present calculation tables (e.g., Letter-to-Number matrix for Chaldean, elimination remainder table for FLAMES).
3. **Structured Schema Markup:**
   - Every tool page includes `WebApplication` or `SoftwareApplication` JSON-LD schema with `operatingSystem: All`, `applicationCategory: EntertainmentApplication`.
   - Every supporting page includes `Article` schema with `author` (Person entity) and `publisher` (Organization entity).
4. **Who/How/Why E-E-A-T Disclosures:**
   - Clear calculation methodology disclosure: "How this algorithm works" to pass Google Helpful Content criteria.

---

## 6. Internal Linking Architecture (Strict Hub-and-Spoke)

- **Spoke-to-Hub:** Every supporting page must pass contextual PageRank back to its Parent Tool via a contextual anchor in the first 200 words.
- **Hub-to-Homepage:** Every Tool page breadcrumbs back to `/` and features a "Related Romantic & Astrological Tools" sidebar.
- **No Circular Cannibalizing Links:** Never use the exact target keyword of the child page as the anchor pointing to the parent.

---

## 7. Child Plan Documents Reference

Detailed keyword, title, meta description, and content briefs for each tool cluster are documented in:
1. [SEO-PLAN-FLAMES-PERCENTAGE.md](file:///d:/flames-calculator/SEO-PLAN-FLAMES-PERCENTAGE.md)
2. [SEO-PLAN-LUCKY-NUMBER.md](file:///d:/flames-calculator/SEO-PLAN-LUCKY-NUMBER.md)
3. [SEO-PLAN-NAME-NUMEROLOGY.md](file:///d:/flames-calculator/SEO-PLAN-NAME-NUMEROLOGY.md)
4. [SEO-PLAN-MOBILE-NUMEROLOGY.md](file:///d:/flames-calculator/SEO-PLAN-MOBILE-NUMEROLOGY.md)
5. [SEO-PLAN-D9-NAVAMSA-CHART.md](file:///d:/flames-calculator/SEO-PLAN-D9-NAVAMSA-CHART.md)
