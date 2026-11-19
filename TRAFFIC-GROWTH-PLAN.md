# 🔥 FLAMECalculator.in — Traffic Growth Plan

> **Current State:** ~240 clicks/day | 162K impressions/month | Avg Position 5.6 | 92% India | 84% Mobile
> **Target:** 1,000 clicks/day within 90 days
> **Strategy:** Expand from 1 tool → 7 tools, capturing low-KD Vedic + love calculator clusters

---

## Executive Summary

The site ranks Page 1 for core FLAMES terms but is leaving enormous traffic on the table. The keyword research reveals 7 adjacent clusters with a combined addressable volume of **~247,000 searches/month** — most with KD under 25. The fastest path to 1,000 visits/day is to build **Vedic astrology tools** (Kundali Matching, Gun Milan, Nakshatra) which have extremely low competition, then attack the larger love calculator cluster with authority built from those easy wins.

**AdSense note:** Publisher ID `ca-pub-1846137430180625` is already live. Every new tool page = additional ad real estate at the same RPM.

---

## Priority Build Order

Based on **Opportunity Score = Volume × (100 − KD)**:

| # | Tool | Vol | KD | Score | Route |
|---|------|-----|----|-------|-------|
| 1 | Kundali Matching by Name | 18,100 | 9 | **164,710** | `/kundali-matching` |
| 2 | Couple Name Combiner | 12,100 | 18 | **99,220** | `/couple-name-combiner` |
| 3 | Gun Milan Calculator | 27,100 | 36 | **73,170** | `/gun-milan` (upgrade) |
| 4 | Nakshatra Calculator | 8,100 | 17 | **67,230** | `/nakshatra-calculator` |
| 5 | Love Calculator by Name | 49,500 | 45 | **27,225** | `/love-calculator-by-name` |
| 6 | WhatsApp Dare Games | 2,900 | 18 | **23,780** | `/whatsapp-dare-games` |
| 7 | Manglik Dosha Calculator | 1,600 | 24 | **12,160** | `/manglik-dosha-calculator` |

> [!IMPORTANT]
> Build in this exact order. KD 9 for Kundali Matching is a gift — no other tool on this list is easier to rank. Start there.

---

## Phase 1 — Week 1–2: Quick Content Wins (No Coding)

These are SEO content pages that can rank without an interactive tool. Create them first to establish topical authority while the tools are built.

### Pages to Create

| Page | Target Keyword | Volume | KD | Content Type |
|------|---------------|--------|----|-------------|
| `/kundali-matching` | kundali matching by name and date of birth | 18,100 | 9 | Article + tool placeholder CTA |
| `/couple-name-combiner` | couple name combiner | 12,100 | 18 | Article + "tool coming soon" banner |
| `/nakshatra-calculator` | nakshatra calculator by date of birth | 8,100 | 17 | Article + tool placeholder CTA |
| `/whatsapp-dare-games` | dare games link for whatsapp | 2,900 | 18 | Article + link to existing `/dare` |
| `/manglik-dosha-calculator` | manglik dosha calculator | 1,600 | 24 | Article + DOB form UI |

### Content Structure for Each Page

```
H1: [Tool Name] — Free Online [Tool] by Name / Date of Birth
Intro paragraph (150 words, answer the query directly)
→ [Interactive Tool Widget]
H2: What is [Topic]?
H2: How Does [Tool] Work?
H2: [Topic] Scoring / Results Explained (table)
H2: FAQPage schema questions (5 Q&As)
H2: Related Tools (internal links)
```

> [!TIP]
> The `/gun-milan` page already exists as an article. Add an interactive tool at the TOP of the page (before existing content). Google rewards pages that answer the query immediately.

---

## Phase 2 — Week 2–4: Interactive Tool Builds

### Tool 1: Kundali Matching by Name 🏆
**Route:** `/kundali-matching` | **Target:** 18,100/mo | **KD: 9**

**What it does:**
- Input: Boy's name + Girl's name (+ optional DOB)
- Output: Simulated Ashtakoota score (out of 36), compatibility verdict, 8 Guna breakdown table

**Implementation (name-only mode):**
1. Map each name → Nakshatra using a name-initial to Nakshatra lookup table (27 Nakshatras, common Indian names)
2. For each pair, look up each of the 8 Gunas (Varna, Vasya, Tara, Yoni, Graha Maitri, Gana, Bhakuta, Nadi) from a static compatibility matrix
3. Sum scores → show total/36 with emoji verdict
4. Show "For accurate results based on actual birth chart, enter Date of Birth" upsell to DOB mode

**Files to create:**
```
app/kundali-matching/
  page.tsx          ← metadata + schema
  KundaliClient.tsx ← 'use client' interactive tool
app/lib/kundali.ts  ← matching logic + data tables
```

**Schema:** `SoftwareApplication` + `FAQPage` + `BreadcrumbList`

---

### Tool 2: Couple Name Combiner 💑
**Route:** `/couple-name-combiner` | **Target:** 12,100/mo | **KD: 18**

**What it does:**
- Input: Name 1 + Name 2
- Output: 5–8 combined names (e.g. "Priya + Rahul" → "Prahul", "Riya", "Raiya")

**Algorithm options:**
1. **Blend:** First half of Name1 + Second half of Name2
2. **Reverse Blend:** First half of Name2 + Second half of Name1
3. **Initials Merge:** P+R portmanteau
4. **Vowel Bridge:** Keep vowels, merge consonants
5. **Syllable Swap:** Split both by syllable, recombine

**Output extras:**
- Star rating for each combo ("Prahul ⭐⭐⭐⭐⭐ — flows naturally!")
- WhatsApp share: "We combined our names and got: Prahul 💕"
- Baby name mode (if "for baby" intent detected via URL param `?for=baby`)

**Files to create:**
```
app/couple-name-combiner/
  page.tsx
  NameCombinerClient.tsx
app/lib/name-combiner.ts
```

---

### Tool 3: Gun Milan Calculator (Upgrade Existing)
**Route:** `/gun-milan` | **Target:** 27,100/mo | **KD: 36**

**Current state:** Article only. Needs interactive tool prepended.

**What to add:**
- Same logic as Kundali Matching tool (they're the same thing — Ashtakoota = Gun Milan)
- Add a `GunMilanClient.tsx` component
- Prepend it to the existing article content in `page.tsx`
- Change H1 to target "gun milan calculator by name"
- Keep all existing article content below — it's good for SEO

**Files to create:**
```
app/gun-milan/
  GunMilanClient.tsx  ← NEW interactive tool
  page.tsx            ← EDIT: add tool at top, update title/meta
```

> [!NOTE]
> Kundali Matching and Gun Milan are the same calculation. Build the logic once in `app/lib/kundali.ts`, import it in both. Pure ponytail.

---

### Tool 4: Nakshatra Calculator
**Route:** `/nakshatra-calculator` | **Target:** 8,100/mo | **KD: 17**

**What it does:**
- Input: Date of Birth + Time (optional) + Place (optional)
- Output: Janma Nakshatra name, Nakshatra lord, Rashi (Moon sign), Pada, lucky details

**Implementation (simplified — no ephemeris):**
- Use a static date-to-Nakshatra lookup table (each Nakshatra spans ~13.3°, Moon moves ~13°/day)
- For name-only mode: map name initial → Nakshatra using the standard "naam akshar" (Vedic name syllable) table
- For DOB mode: approximate Moon position using simplified astronomical formula

**Files to create:**
```
app/nakshatra-calculator/
  page.tsx
  NakshatraClient.tsx
app/lib/nakshatra.ts   ← 27 Nakshatras data + DOB lookup
```

---

### Tool 5: Love Calculator by Name
**Route:** `/love-calculator-by-name` | **Target:** 49,500/mo | **KD: 45**

**What it does:**
- Same FLAMES algorithm but outputs a **love percentage** (0–100%) instead of a letter
- Different enough from homepage to avoid cannibalization

**Algorithm:**
1. Run FLAMES cancellation on both names
2. Map result: F=60%, L=95%, A=75%, M=99%, E=10%, S=50%
3. Add "compatibility factors" based on:
   - Name length difference (smaller diff = higher %)
   - Shared letters count (more = higher %)
   - First letter zodiac compatibility (lookup table)
4. Display animated percentage meter + love verdict

**Why it won't cannibalize homepage:**
- Homepage = FLAMES game (categorical: F/L/A/M/E/S)
- This page = Love percentage (numeric: 73%)
- Different user intent, different output format

**Files to create:**
```
app/love-calculator-by-name/
  page.tsx
  LoveCalcClient.tsx
```

---

### Tool 6: WhatsApp Dare Games Page
**Route:** `/whatsapp-dare-games` | **Target:** 2,900/mo | **KD: 18**

**What it does:**
- Landing page with curated dare game sets
- Each dare set has a shareable link that leads to the existing `/dare` tool
- Acts as SEO entry point → funnels into existing viral dare mechanism

**Content:**
- 10 pre-built dare game templates (love dare, friendship dare, crush dare, couple dare)
- Each shows preview questions + a "Play Now" button → `/dare?to=[blank]`
- One-tap WhatsApp share for each template

**Files to create:**
```
app/whatsapp-dare-games/
  page.tsx   ← article + dare template grid
```

No new tool logic needed — reuse `/dare`.

---

### Tool 7: Manglik Dosha Calculator
**Route:** `/manglik-dosha-calculator` | **Target:** 1,600/mo | **KD: 24**

**What it does:**
- Input: Date of Birth
- Output: Whether user is Manglik (yes/no), which house Mars is in, severity level, remedies

**Implementation:**
- Simplified planetary position calculation (Mars position based on DOB)
- Mars in houses 1, 4, 7, 8, 12 = Manglik
- Partial Manglik (some traditions: 2nd house)
- Include remedies section (content, not medical advice)

**Files to create:**
```
app/manglik-dosha-calculator/
  page.tsx
  ManglikClient.tsx
app/lib/manglik.ts
```

---

## Phase 3 — Week 4–8: SEO Reinforcement

### Internal Linking Matrix

Create a hub-and-spoke structure:

```
Homepage (FLAMES Calculator)
├── /kundali-matching         ← "Check marriage compatibility"
├── /couple-name-combiner     ← "Combine your names"
├── /gun-milan                ← "36 Gunas check"
├── /nakshatra-calculator     ← "Find your birth star"
├── /love-calculator-by-name  ← "Love percentage"
├── /manglik-dosha-calculator ← "Are you Manglik?"
└── /whatsapp-dare-games      ← "Play dare with your crush"
```

**Rules:**
- Every tool page links to 3 other tool pages in a "Related Tools" section
- Homepage footer has links to all tools
- After every tool result → show "Also try: [2 related tools]"

### Schema to Add on Every Tool Page

```json
{
  "@type": "SoftwareApplication",
  "name": "[Tool Name]",
  "applicationCategory": "LifestyleApplication",
  "operatingSystem": "Web",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" }
}
```

Plus `FAQPage` with 5 Q&As targeting long-tail keywords.

### Content Freshness

Update `dateModified` in schema every 30 days. Google values freshness for informational tools.

---

## Phase 4 — Week 6–12: Performance & Speed

> [!WARNING]
> Current mobile LCP is 4.4s and Performance score is 69. This is hurting rankings.
> Fixing this is worth more clicks than a new page.

### Fixes (in priority order):

1. **Image optimization** — Convert OG/hero images to WebP, add `priority` prop to above-fold `<Image>` components
2. **Font loading** — Add `font-display: swap` and preload critical font weights
3. **Bundle size** — Run `next build --analyze` to find large dependencies
4. **CSS** — Remove unused Tailwind classes with PurgeCSS (already in Next.js, check config)
5. **Third-party scripts** — Delay AdSense load until after LCP using `strategy="lazyOnload"` on the Script tag

> [!IMPORTANT]
> Do NOT touch the AdSense publisher ID `ca-pub-1846137430180625` or the script content. Only the loading strategy attribute is safe to change.

---

## AdSense Revenue Projections

Assumptions: India RPM ≈ \$0.30–0.50, US RPM ≈ \$1.50–3.00

| Traffic Level | Daily Clicks | Est. Monthly Revenue |
|---------------|-------------|---------------------|
| Current       | 240          | \$30–50/mo          |
| After Phase 2 | 600          | \$75–125/mo         |
| Target        | 1,000        | \$130–200/mo        |
| Stretch (90d) | 2,000        | \$260–400/mo        |

**Revenue multiplier levers:**
- More pages = more ad units shown per session
- Vedic astrology pages → higher intent → better RPM
- US traffic from love calculator cluster → 5× RPM vs India

---

## 90-Day Milestones

| Week | Action | Expected Clicks/Day |
|------|--------|---------------------|
| 1–2  | Content pages live (no tool yet) | 240 → 300 |
| 3–4  | Kundali Matching + Couple Name Combiner tools live | 300 → 450 |
| 5–6  | Gun Milan upgraded + Nakshatra tool live | 450 → 650 |
| 7–8  | Love Calculator + Dare Games page live | 650 → 800 |
| 9–10 | Manglik Dosha + performance fixes | 800 → 1,000 |
| 11–12 | Internal linking pass + schema refresh | 1,000 → 1,200+ |

---

## What NOT to Do

- ❌ Don't add fake `aggregateRating` — Google penalizes fabricated reviews
- ❌ Don't build all tools at once — ship one, let it index, then next
- ❌ Don't change AdSense publisher ID or script content
- ❌ Don't target Hindi keywords yet — build authority in English first, then expand
- ❌ Don't buy backlinks — these are low-KD terms, organic authority will come

---

## Files Reference

| File | Status | Action |
|------|--------|--------|
| `app/kundali-matching/page.tsx` | ✅ Completed | Production Live |
| `app/kundali-matching/KundaliClient.tsx` | ✅ Completed | Production Live |
| `app/lib/kundali.ts` | ✅ Completed | Production Live |
| `app/couple-name-combiner/page.tsx` | ✅ Completed | Production Live |
| `app/couple-name-combiner/NameCombinerClient.tsx` | ✅ Completed | Production Live |
| `app/lib/name-combiner.ts` | ✅ Completed | Production Live |
| `app/gun-milan/page.tsx` | ✅ Completed | Upgraded with Interactive Tool |
| `app/gun-milan/GunMilanClient.tsx` | ✅ Completed | Production Live |
| `app/nakshatra-calculator/page.tsx` | ✅ Completed | Production Live |
| `app/nakshatra-calculator/NakshatraClient.tsx` | ✅ Completed | Production Live |
| `app/lib/nakshatra.ts` | ✅ Completed | Production Live |
| `app/love-calculator-by-name/page.tsx` | ✅ Completed | Production Live |
| `app/love-calculator-by-name/LoveCalculatorClient.tsx` | ✅ Completed | Production Live |
| `app/whatsapp-dare-games/page.tsx` | ✅ Completed | Production Live |
| `app/whatsapp-dare-games/WhatsappDareHubClient.tsx` | ✅ Completed | Production Live |
| `app/manglik-dosha-calculator/page.tsx` | ✅ Completed | Production Live |
| `app/manglik-dosha-calculator/ManglikClient.tsx` | ✅ Completed | Production Live |
| `app/lib/manglik.ts` | ✅ Completed | Production Live |

---

*Last updated: November 2026 | Based on Semrush India data + GSC live data (Oct 18 – Nov 15, 2026)*
