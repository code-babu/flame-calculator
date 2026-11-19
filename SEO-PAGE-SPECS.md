# 🚀 Master SEO & Page Specification Blueprint
### flamecalculator.in — Organic Growth & Viral Scale Engine

This document contains the production-grade SEO specifications, metadata, heading hierarchies, content blueprints, schema markup, and internal linking strategies for all **7 target expansion pages**.

---

## Quick Reference Index

1. [`/kundali-matching`](#page-1-kundali-matching-by-name-and-dob) — **Priority #1** (18,100 Vol | KD 9)
2. [`/couple-name-combiner`](#page-2-couple-name-combiner) — **Priority #2** (12,100 Vol | KD 18)
3. [`/gun-milan`](#page-3-gun-milan-calculator-upgrade) — **Priority #3** (27,100 Vol | KD 36)
4. [`/nakshatra-calculator`](#page-4-nakshatra-calculator) — **Priority #4** (8,100 Vol | KD 17)
5. [`/love-calculator-by-name`](#page-5-love-calculator-by-name) — **Priority #5** (49,500 Vol | KD 45)
6. [`/whatsapp-dare-games`](#page-6-whatsapp-dare-games) — **Priority #6** (2,900 Vol | KD 18)
7. [`/manglik-dosha-calculator`](#page-7-manglik-dosha-calculator) — **Priority #7** (1,600 Vol | KD 24)

---

## Page 1: Kundali Matching by Name and DOB

### 1. SEO Metadata

- **Route:** `/kundali-matching`
- **Canonical URL:** `https://www.flamecalculator.in/kundali-matching`
- **Meta Title:** `Kundali Matching by Name & Date of Birth [Free Online Kundli Milan]` *(59 chars)*
- **Meta Description:** `Check free Kundali Matching by name and date of birth online. Calculate 36 Guna Ashtakoota compatibility score, Nadi dosha, and marriage horoscope instantly.` *(155 chars)*
- **Robots:** `index, follow, max-image-preview:large, max-snippet:-1`
- **OpenGraph Type:** `website`
- **OG Title:** `Kundali Matching Online: 36 Guna Milan by Name & DOB`
- **OG Description:** `Get your free marriage horoscope compatibility score (out of 36 Gunas). Instant Vedic Kundli Milan by Name & Date of Birth.`
- **OG Image:** `/og-kundali-matching.jpg` (1200x630)

### 2. Keyword Strategy

- **Primary Keyword:** `kundali matching by name and date of birth` (18,100 | KD 9)
- **Secondary Keywords:**
  - `kundali matching by name` (9,900 | KD 14)
  - `kundli matching by name` (9,900 | KD 20)
  - `kundli milan by name` (5,400 | KD 11)
  - `kundali milan by name` (3,600 | KD 11)
  - `janam kundali matching by name` (1,900 | KD 14)
  - `kundali matching by name free` (1,300 | KD 13)
- **Search Intent:** Informational & High-Intent Utility (User wants instant Guna score without paying or waiting for an astrologer).

### 3. Heading & Content Hierarchy

```markdown
# H1: Kundali Matching by Name and Date of Birth Online
[Interactive Kundali Matching Tool Widget (Boy & Girl Names + Optional DOB)]
  - Mode toggle: "Quick Match by Name" | "Detailed Match (Name + DOB)"
  - Instant score display: XX / 36 Gunas + Compatibility Badge
  - Ashtakoota Breakdown table (8 Gunas)
  - One-tap WhatsApp Share verdict button

## H2: Free Online Kundali Milan for Marriage Compatibility
- What Kundali Milan is in Vedic astrology
- The difference between name-based Milan (Swar Shastra) vs horoscope Janam Kundli Milan

## H2: Understanding the 36 Guna Ashtakoota Scoring System
- Table of 8 Kootas:
  1. Varna (1 Point) - Spiritual & Ego Compatibility
  2. Vasya (2 Points) - Mutual Attraction & Dominance
  3. Tara (3 Points) - Destiny & Health Compatibility
  4. Yoni (4 Points) - Physical & Intimacy Compatibility
  5. Graha Maitri (5 Points) - Psychological & Intellectual Bond
  6. Gana (6 Points) - Temperament (Deva, Manushya, Rakshasa)
  7. Bhakoot (7 Points) - Family Welfare, Financial Growth & Longevity
  8. Nadi (8 Points) - Physiological Genetics, Health & Progeny
- What different scores mean:
  - Below 18: Not recommended
  - 18 to 24: Acceptable / Average
  - 25 to 32: Good match
  - 33 to 36: Excellent / Rare union

## H2: How to Match Kundali by Name Only
- Explanation of Naam Rashi (Name zodiac) & First Letter Nakshatra mapping
- When name matching is useful (when birth time or exact date is unknown)

## H2: Common Kundli Doshas and Their Significance
- Nadi Dosha (genetic incompatibility & remedies)
- Bhakoot Dosha (emotional/financial discord)
- Manglik Dosha summary (Mars placement preview)

## H2: Frequently Asked Questions (FAQ)
- Can Kundali be matched only by name?
- How many Gunas must match for a successful marriage?
- What happens if Nadi Dosha is present in Kundali Milan?
- Is online Kundali matching accurate without exact birth time?
- What is the difference between FLAMES test and Kundali Milan?
```

### 4. Interactive Tool Specs (`KundaliClient.tsx`)

- **Inputs:**
  - Boy's Name (Required text)
  - Girl's Name (Required text)
  - Boy's DOB (Optional date picker)
  - Girl's DOB (Optional date picker)
- **Algorithm:**
  - Standard Vedic *Avakahada Chakra* mapping for First Letter $\rightarrow$ Nakshatra & Charan
  - Calculates 8 Koota points dynamically
  - Outputs Total Score (e.g., 28 / 36) + Status ("Uttam Match" / "Madhyam Match" / "Dosha Alert")
- **Social / Viral Loop:**
  - Pre-filled WhatsApp button: *"We tested our marriage horoscope on Kundali Matching and got 29/36 Gunas (Uttam Match) 💍 Check yours here: [URL]"*

### 5. Structured Data (Schema.org JSON-LD)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.flamecalculator.in" },
        { "@type": "ListItem", "position": 2, "name": "Kundali Matching", "item": "https://www.flamecalculator.in/kundali-matching" }
      ]
    },
    {
      "@type": "SoftwareApplication",
      "name": "Kundali Matching by Name and Date of Birth",
      "operatingSystem": "All",
      "applicationCategory": "LifestyleApplication",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "INR" }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can Kundali be matched only by name?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, when birth time or date is unknown, Vedic astrology uses Naam Rashi (Name Zodiac) based on the first sound of your name to calculate the 36 Gunas."
          }
        },
        {
          "@type": "Question",
          "name": "How many Gunas should match for marriage?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A minimum of 18 out of 36 Gunas is required for marriage approval. A score between 25-32 is considered very good, while above 32 is an exceptional match."
          }
        },
        {
          "@type": "Question",
          "name": "What is the most critical Koota in Kundali matching?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Nadi Koota carries 8 points (the highest single weight) and governs genetic compatibility, health, and progeny. Matching the same Nadi leads to Nadi Dosha."
          }
        }
      ]
    }
  ]
}
```

### 6. Internal Linking Strategy

- **Incoming Links (from existing pages):**
  - Homepage footer & hero related links: `"Kundali Matching"`
  - `/gun-milan` article: `"For detailed horoscope matching, use our Kundali Matching by Name tool."`
  - `/name-matching-for-marriage`: Callout banner linking to Kundali Matching
- **Outgoing Links:**
  - Link to `/gun-milan` (anchor: `"36 Guna Ashtakoota table"`)
  - Link to `/manglik-dosha-calculator` (anchor: `"check Manglik Dosha status"`)
  - Link to `/nakshatra-calculator` (anchor: `"find your Janma Nakshatra"`)

---

## Page 2: Couple Name Combiner

### 1. SEO Metadata

- **Route:** `/couple-name-combiner`
- **Canonical URL:** `https://www.flamecalculator.in/couple-name-combiner`
- **Meta Title:** `Couple Name Combiner: Create Cute Ship & Baby Names Online` *(58 chars)*
- **Meta Description:** `Combine two names to generate unique couple nicknames, relationship ship names, hashtag ideas, and baby names instantly. Free cute couple name generator!` *(154 chars)*
- **Robots:** `index, follow, max-image-preview:large, max-snippet:-1`
- **OpenGraph Type:** `website`
- **OG Title:** `Couple Name Combiner & Ship Name Generator Online`
- **OG Description:** `Blend two names into aesthetic couple nicknames, wedding hashtags, and cute baby names in 1 second.`
- **OG Image:** `/og-couple-name-combiner.jpg`

### 2. Keyword Strategy

- **Primary Keyword:** `couple name combiner` (12,100 | KD 18)
- **Secondary Keywords:**
  - `name combiner for couple` (5,400 | KD 15)
  - `couple name combination` (1,300 | KD 12)
  - `combination name of couple` (390 | KD 10)
  - `combine name of couple` (320 | KD 23)
  - `name combination generator for couple` (320 | KD 30)
  - `couple name combiner for baby` (170 | KD 27)
  - `couple name combiner for wedding` (140 | KD 20)
- **Search Intent:** Viral / Social / Creative (Couples looking for cute Instagram ship names, wedding hashtag creators, parents looking for blended baby names).

### 3. Heading & Content Hierarchy

```markdown
# H1: Couple Name Combiner — Generate Cute Ship & Relationship Names
[Interactive Name Combiner Tool]
  - Inputs: Name 1 (e.g. Rahul) + Name 2 (e.g. Priya)
  - Purpose Filters: "Couple / Ship Names" | "Wedding Hashtags" | "Baby Names"
  - Results Grid: 6-10 generated variations with cute love ratings
  - Quick "Copy" and "Share on WhatsApp / Instagram Story" buttons

## H2: How to Combine Two Names to Make One for a Couple
- Explanation of portmanteau syllable blending
- Forward blends vs Reverse blends vs Phonetic merges

## H2: Popular Couple Nickname Combinations for Inspiration
- Celebrity inspiration examples (Virushka, Saifeena, Brangelina, Bennifer)
- Why ship names are trending on Instagram, TikTok, and WhatsApp

## H2: Couple Name Combiner for Wedding Hashtags (#TheWeddingMerge)
- How to transform your combined name into memorable Instagram wedding hashtags
- Examples: #PrahulKiShaadi, #VirushkaForever, #TwoHeartsOneName

## H2: Combining Couple Names for Unique Baby Names
- Blending mother & father names for meaningful boy and girl names
- Tips for ensuring harmonious pronunciation and positive meanings

## H2: Frequently Asked Questions (FAQ)
- How does the couple name combiner algorithm work?
- Can I use this tool to create baby names from parents' names?
- Is this couple name combination generator free to use?
- How do I pick the best ship name from the generated list?
```

### 4. Interactive Tool Specs (`NameCombinerClient.tsx`)

- **Inputs:**
  - First Partner Name (text)
  - Second Partner Name (text)
  - Style selector (Modern Short, Cute, Wedding Hashtag, Baby Blend)
- **Algorithm:**
  - Prefix-Suffix merge: `name1.slice(0, mid1) + name2.slice(mid2)`
  - Suffix-Prefix reverse merge
  - Vowel-gluing for phonetically pleasing flow
  - Slang suffix appenders for wedding hashtags (`#PrahulForever`, `#PrahulGetHitched`)
- **Viral Feature:**
  - "Download Aesthetic Story Card" / Copy Hashtag in 1 tap

### 5. Structured Data (Schema.org JSON-LD)

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.flamecalculator.in" },
        { "@type": "ListItem", "position": 2, "name": "Couple Name Combiner", "item": "https://www.flamecalculator.in/couple-name-combiner" }
      ]
    },
    {
      "@type": "SoftwareApplication",
      "name": "Couple Name Combiner",
      "applicationCategory": "EntertainmentApplication",
      "operatingSystem": "All",
      "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" }
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How does the couple name combiner generate names?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The tool uses phonetic syllable splicing and linguistic portmanteau techniques to merge the first and last halves of both names, creating harmonized, pronounceable blends."
          }
        },
        {
          "@type": "Question",
          "name": "Can I use this couple name combiner for wedding hashtags?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes! The tool features a wedding hashtag mode that pairs your combined name with popular celebration keywords like #Forever, #GetsHitched, and #KiShaadi."
          }
        }
      ]
    }
  ]
}
```

### 6. Internal Linking Strategy

- **Incoming Links:**
  - Homepage: Feature card `"Try our Couple Name Combiner"`
  - `/name-compatibility-game`: Link to `"Combine your names into a cute ship name"`
  - `/flames-percentage-calculator`: Post-result banner
- **Outgoing Links:**
  - Link to `/love-calculator-by-name` (anchor: `"calculate your love percentage score"`)
  - Link to `/dare` (anchor: `"send a romantic dare to your partner"`)

---

## Page 3: Gun Milan Calculator (Upgrade)

### 1. SEO Metadata

- **Route:** `/gun-milan`
- **Canonical URL:** `https://www.flamecalculator.in/gun-milan`
- **Meta Title:** `Gun Milan Calculator: 36 Guna Matching by Name & DOB Online` *(58 chars)*
- **Meta Description:** `Free Gun Milan Calculator for marriage. Calculate 36 Gunas Ashtakoota score online by name and date of birth with full Guna breakdown and Nadi Dosha check.` *(154 chars)*
- **Robots:** `index, follow, max-image-preview:large, max-snippet:-1`
- **OpenGraph Type:** `article`
- **OG Title:** `Gun Milan Calculator: 36 Guna Matching for Marriage`
- **OG Description:** `Test 36 Guna Ashtakoota compatibility for marriage instantly. Free online Guna Milan by name.`
- **OG Image:** `/og-image.jpg`

### 2. Keyword Strategy

- **Primary Keyword:** `gun milan by name` (27,100 | KD 36)
- **Secondary Keywords:**
  - `gun milan` (18,100 | KD 25)
  - `gun milan calculator` (3,600 | KD 27)
  - `guna milan` (2,900 | KD 20)
  - `gun milan by name and date of birth` (2,400 | KD 29)
  - `ashtakoota milan` (2,400 | KD 23)
  - `gun milan chart` (2,400 | KD 24)
  - `gun milan calculator by name` (590 | KD 29)
- **Search Intent:** Informational + Immediate Calculation. Users currently land on the article but bounce because there is no calculator at the top!

### 3. Heading & Content Hierarchy (Page Enhancement)

```markdown
# H1: Gun Milan Calculator: 36 Guna Ashtakoota Matching for Marriage
[NEW Interactive GunMilanClient Tool inserted right below H1]
  - Input: Groom Name & Bride Name (+ Optional Birth Details)
  - Real-time Ashtakoota 36 Guna calculation
  - Score meter + Compatibility Status (Uttam, Madhyam, Varjya)
  - Full 8 Guna score summary grid

## H2: What is Gun Milan in Vedic Astrology?
(Retain existing high-quality editorial content)

## H2: The 8 Gunas of Ashtakoota Milan (36 Points Breakdown)
(Retain existing detailed table of Varna, Vasya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, Nadi)

## H2: Minimum Gun Milan Score Required for Marriage
- Detailed score thresholds:
  - 0–17: Unfavorable / High conflict probability
  - 18–24: Moderate compatibility (common average)
  - 25–32: Highly favorable compatibility
  - 33–36: Exceptional celestial match

## H2: How to Calculate Gun Milan by Name Only
- How Swar Shastra (phonetics) maps names to Rashis and Nakshatras

## H2: Nadi Dosha & Bhakoot Dosha in Guna Milan
- In-depth dosha explanations and astrological exemptions

## H2: Frequently Asked Questions (FAQ)
- Updated with structured schema
```

### 4. Interactive Tool Specs (`GunMilanClient.tsx`)

- Uses shared calculation engine with `app/lib/kundali.ts` (Ponytail standard — DRY principle).
- Displays animated 36-point dial with color coding (Red < 18, Yellow 18–24, Green 25+).
- Includes one-click WhatsApp share button.

### 5. Structured Data (Schema.org JSON-LD)

- Retain `Article` schema with author/publisher.
- Add `SoftwareApplication` for the calculator component.
- Add comprehensive `FAQPage` schema.

---

## Page 4: Nakshatra Calculator

### 1. SEO Metadata

- **Route:** `/nakshatra-calculator`
- **Canonical URL:** `https://www.flamecalculator.in/nakshatra-calculator`
- **Meta Title:** `Nakshatra Calculator by Date of Birth & Time [Birth Star Finder]` *(60 chars)*
- **Meta Description:** `Find your Janma Nakshatra (birth star), Rashi, Pada, and ruling planet online. Free Vedic Nakshatra calculator by date of birth, time, and name.` *(148 chars)*
- **Robots:** `index, follow, max-image-preview:large, max-snippet:-1`
- **OpenGraph Type:** `website`
- **OG Title:** `Janma Nakshatra Calculator by Date of Birth & Name`
- **OG Description:** `Discover your Vedic birth star (Nakshatra), Rashi, ruling planet, and life characteristics in seconds.`
- **OG Image:** `/og-nakshatra-calculator.jpg`

### 2. Keyword Strategy

- **Primary Keyword:** `nakshatra calculator by date of birth` (8,100 | KD 17)
- **Secondary Keywords:**
  - `nakshatra calculator` (5,400 | KD 22)
  - `nakshatra by date of birth` (2,400 | KD 17)
  - `janma nakshatra calculator` (1,600 | KD 16)
  - `birth nakshatra calculator` (880 | KD 15)
  - `nakshatra matching` (720 | KD 23)
  - `nakshatra calculator by date of birth and time` (590 | KD 16)
  - `nakshatra calculator by name` (110 | KD 20)
- **Search Intent:** Informational & Astrological Utility.

### 3. Heading & Content Hierarchy

```markdown
# H1: Nakshatra Calculator: Find Your Janma Nakshatra by Date of Birth
[Interactive Nakshatra Calculator Tool]
  - Inputs: Date of Birth, Birth Time (Optional), Birth City/State, or Name
  - Output Card: Nakshatra Name, Nakshatra Lord, Zodiac/Rashi, Symbol, Animal, Lucky Gemstone
  - Quick share summary badge

## H2: What is a Janma Nakshatra in Vedic Astrology?
- The 27 lunar constellations (from Ashwini to Revati)
- How the Moon's longitude at birth defines your mental disposition and destiny

## H2: Complete List of 27 Nakshatras and Their Ruling Lords
- Comprehensive table:
  1. Ashwini (Ketu)
  2. Bharani (Venus)
  3. Krittika (Sun)
  ... through 27. Revati (Mercury)
- Including corresponding Rashi and element (Agni, Prithvi, Vayu, Jala)

## H2: How to Find Your Nakshatra by Name (Naam Nakshatra)
- The syllable-based name system (e.g. Chu, Che, Cho, La = Ashwini)
- When to use Birth Nakshatra vs Name Nakshatra

## H2: Nakshatra Compatibility for Marriage (Koota Matching)
- How your birth star interacts with your partner's star for Yoni and Nadi compatibility

## H2: Frequently Asked Questions (FAQ)
- Can I find my Nakshatra without exact birth time?
- What is the difference between Rashi and Nakshatra?
- Which is the most auspicious Nakshatra?
```

### 4. Interactive Tool Specs (`NakshatraClient.tsx`)

- **Inputs:**
  - Full Name
  - Date of Birth (Day / Month / Year)
  - Birth Time (Hour : Min AM/PM)
- **Library (`app/lib/nakshatra.ts`):**
  - Simplified lunar epoch calculation to derive Moon sign and degree
  - Name sound phonetic lookup fallback for name-only users
- **Output:**
  - Beautiful visual card with Star deity, Ruling planet, Animal sign, Gana, and Personality summary

### 5. Structured Data (Schema.org JSON-LD)

- `BreadcrumbList`
- `SoftwareApplication` (category: `LifestyleApplication`)
- `FAQPage`

---

## Page 5: Love Calculator by Name (Percentage Score)

### 1. SEO Metadata

- **Route:** `/love-calculator-by-name`
- **Canonical URL:** `https://www.flamecalculator.in/love-calculator-by-name`
- **Meta Title:** `Love Calculator by Name: Test Real Love Percentage Online` *(57 chars)*
- **Meta Description:** `Calculate real love percentage by name online! Enter two names to see your true love compatibility score, love meter calculation, and soulmate verdict.` *(152 chars)*
- **Robots:** `index, follow, max-image-preview:large, max-snippet:-1`
- **OpenGraph Type:** `website`
- **OG Title:** `Love Calculator by Name: True Love Percentage Test`
- **OG Description:** `Test your love compatibility percentage with your crush or partner. Instant numerical love meter calculation!`
- **OG Image:** `/og-love-calculator.jpg`

### 2. Keyword Strategy

- **Primary Keyword:** `love calculator by name` (49,500 | KD 45)
- **Secondary Keywords:**
  - `calculator love by name` (49,500 | KD 45)
  - `calculate love percentage by name` (4,400 | KD 36)
  - `love calculator by name and date of birth` (4,400 | KD 32)
  - `love percentage calculator by name` (2,900 | KD 32)
  - `real love calculator by name` (210 | KD 43)
  - `true love calculator by name` (210 | KD 45)
- **Search Intent:** Viral, Casual Entertainment, Relationship curiosity (Huge US & Indian global query).

### 3. Heading & Content Hierarchy

```markdown
# H1: Love Calculator by Name — Real Love Percentage Test
[Interactive Love Calculator Tool]
  - Name 1 & Name 2 inputs
  - Optional DOB toggle
  - Animated rotating heart calculation loader
  - Percentage Meter (0% to 100%) + Love Quote + Dynamic Roast/Hype verdict
  - Green WhatsApp Share button

## H2: How to Calculate Love Percentage by Name
- Explaining the letter compatibility & numerological vibration math
- Why name-based compatibility has fascinated generations

## H2: Understanding Your Love Meter Score
- 90% – 100%: True Soulmates (Unbreakable bond)
- 75% – 89%: Deep Affection & Strong Mutual Chemistry
- 50% – 74%: Great Potential (Needs open communication)
- Below 50%: Opposites Attract / High Drama Relationship

## H2: Real Love Calculator vs FLAMES Game: What's the Difference?
- Explaining percentage-based scoring vs the classic FLAMES relational letters
- Link to Homepage FLAMES game

## H2: Tips to Strengthen Your Love Compatibility
- Meaningful habits for modern couples
- Fun relationship games to play on WhatsApp

## H2: Frequently Asked Questions (FAQ)
- Can an algorithm accurately calculate true love?
- Does entering full names change the love percentage score?
- Is this love calculator 100% private and confidential?
```

### 4. Interactive Tool Specs (`LoveCalcClient.tsx`)

- High-retention micro-animations (heart pulsing, counter incrementing to final percentage).
- Generates dynamic personalized love card that users can screenshot or share.
- Direct CTA: *"Play a Love Dare Game with [Name 2] on WhatsApp $\rightarrow$"*

---

## Page 6: WhatsApp Dare Games

### 1. SEO Metadata

- **Route:** `/whatsapp-dare-games`
- **Canonical URL:** `https://www.flamecalculator.in/whatsapp-dare-games`
- **Meta Title:** `WhatsApp Dare Games Link with Answers for Friends & Crush` *(59 chars)*
- **Meta Description:** `Best WhatsApp dare games links with answers for crush, boyfriend, girlfriend, and best friends. Create custom interactive WhatsApp dare links with instant reveal!` *(157 chars)*
- **Robots:** `index, follow, max-image-preview:large, max-snippet:-1`
- **OpenGraph Type:** `website`
- **OG Title:** `WhatsApp Dare Games with Answers: Test Your Crush & Friends`
- **OG Description:** `Send interactive dare games on WhatsApp! 50+ romantic, funny, and secret crush dare questions with instant answers.`
- **OG Image:** `/og-whatsapp-dares.jpg`

### 2. Keyword Strategy

- **Primary Keyword:** `dare games link for whatsapp with answers` (2,900 | KD 18)
- **Secondary Keywords:**
  - `dare games for whatsapp` (2,400 | KD 20)
  - `whatsapp dare games` (1,900 | KD 22)
  - `dare game for whatsapp link` (1,300 | KD 18)
  - `whatsapp dare questions` (880 | KD 25)
  - `dare game link for whatsapp` (720 | KD 18)
  - `dare games for whatsapp with answers` (390 | KD 20)
  - `love dare game for whatsapp` (320 | KD 20)
- **Search Intent:** Entertainment & Social Sharing (High school/college viral traffic, weekend & late-night traffic peaks).

### 3. Heading & Content Hierarchy

```markdown
# H1: WhatsApp Dare Games with Answers — Free Interactive Dare Links
[Direct Generator / Fast Action Card linking to /dare]
  - "Create Your Secret Crush Dare Link in 10 Seconds"
  - Interactive Preview of the top dare challenge templates

## H2: Popular WhatsApp Dare Games Categories
- Category 1: Crush & Romantic Dares (Heart rate test)
- Category 2: Funny & Embarrassing Truth Dares
- Category 3: Best Friend Loyalty Questions
- Category 4: 1 to 10 Number Dares with Hidden Answers

## H2: 25+ Best WhatsApp Dare Questions and Answers
- Curated list with one-tap "Copy to Clipboard" buttons
- Formatted with emojis ready for WhatsApp chat forwarding

## H2: How to Create Your Own Custom WhatsApp Dare Game Link
- Step 1: Enter your name
- Step 2: Pick your dare questions
- Step 3: Put on your WhatsApp Status
- Step 4: Watch your friends' secret confessions come in

## H2: Frequently Asked Questions (FAQ)
- How do dare game links work on WhatsApp?
- Can my friends see who sent the answers?
- Are these WhatsApp dare questions safe for all ages?
```

### 4. Interactive Integration

- Integrates seamlessly with existing `/dare` route.
- Acts as the top-of-funnel SEO magnet capturing searchers, giving them ready-to-copy dare lists, and funneling them into creating custom links on `/dare`.

---

## Page 7: Manglik Dosha Calculator

### 1. SEO Metadata

- **Route:** `/manglik-dosha-calculator`
- **Canonical URL:** `https://www.flamecalculator.in/manglik-dosha-calculator`
- **Meta Title:** `Manglik Dosha Calculator by Date of Birth [Kuja Dosha Check]` *(60 chars)*
- **Meta Description:** `Check Manglik Dosha (Kuja Dosha) online by date of birth and name. Find out if you are Anshik Manglik or Purna Manglik with remedies and marriage effects.` *(154 chars)*
- **Robots:** `index, follow, max-image-preview:large, max-snippet:-1`
- **OpenGraph Type:** `website`
- **OG Title:** `Am I Manglik? Free Manglik Dosha Calculator Online`
- **OG Description:** `Instant Vedic Kuja Dosha check by birth date. Discover planetary Mars placement, severity level, and authentic remedies.`
- **OG Image:** `/og-manglik-calculator.jpg`

### 2. Keyword Strategy

- **Primary Keyword:** `manglik dosha calculator` (1,600 | KD 24)
- **Secondary Keywords:**
  - `manglik calculator` (1,300 | KD 22)
  - `mangal dosha calculator` (720 | KD 22)
  - `am i manglik calculator` (590 | KD 22)
  - `manglik dosha calculator by date of birth` (480 | KD 20)
  - `manglik dosha check` (260 | KD 20)
  - `manglik dosha by date of birth` (140 | KD 19)
- **Search Intent:** Informational & Astrological Anxiety Resolution (Users seeking clarity before matrimonial proposals).

### 3. Heading & Content Hierarchy

```markdown
# H1: Manglik Dosha Calculator: Check Kuja Dosha by Date of Birth
[Interactive Manglik Dosha Calculator Tool]
  - Inputs: Name, Date of Birth, Birth Time, Gender
  - Instant Result Card:
    - Status: "Non-Manglik" | "Anshik (Mild) Manglik" | "Purna (Strong) Manglik"
    - Mars House placement (1st, 4th, 7th, 8th, or 12th house)
    - Key influences on marriage and temperament
    - Vedic cancellation rules applied

## H2: What is Manglik Dosha (Mangal Dosha / Kuja Dosha)?
- Role of Mars (Mangal) in Vedic Astrology
- Why Mars placement in houses 1, 4, 7, 8, 12 creates intense marital energy

## H2: Types of Manglik Dosha: Anshik vs Purna Manglik
- Anshik (Partial / Low) Manglik: Mars in 1st or 4th house (often neutralized after age 28)
- Purna (Complete / High) Manglik: Mars in 7th or 8th house
- Double Manglik Dosha myths debunked

## H2: Manglik Dosha Cancellation Rules (Nivaran Factors)
- When both partners are Manglik
- Jupiter's aspect on Mars
- Mars in own signs (Aries, Scorpio) or exalted sign (Capricorn)

## H2: Simple Vedic Remedies for Manglik Dosha
- Kumbh Vivah explanation
- Tuesday fasting and Hanuman Chalisa recitation
- Wearing Coral (Moonga) after consultation

## H2: Frequently Asked Questions (FAQ)
- Can a Manglik person marry a Non-Manglik?
- Does Manglik Dosha really expire after age 28?
- How accurate is this online Manglik calculator?
```

### 4. Interactive Tool Specs (`ManglikClient.tsx`)

- **Inputs:** Name, Birthdate, Birth Time (Optional), Ascendant/Rashi selection if known.
- **Logic:** Identifies Mars positioning, calculates cancellation aspects, and provides a reassuring, non-fear-mongering breakdown.

---

## Technical SEO & Implementation Rules for All Pages

1. **Clean Schemas Only (No Fake Ratings):**
   - Use `BreadcrumbList`, `FAQPage`, and `SoftwareApplication` / `Article`.
   - Never add synthetic `aggregateRating` or fake reviews.
2. **Speed & Core Web Vitals:**
   - All tool client components loaded lazily using `dynamic(() => import(...), { ssr: false })` where appropriate, or lightweight SSR for instant rendering without layout shift.
   - Images formatted in WebP with explicit width and height.
3. **AdSense Compliance:**
   - Ad slots placed below the first screen fold (under the calculator result card) so users can interact with the tool without intrusive layout shifts.
   - Zero modifications to the global AdSense script in `app/layout.tsx`.

---

*Generated for flamecalculator.in — Full Execution Blueprint*
