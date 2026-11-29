import type { Metadata } from "next";
import { Sparkles, Users, Hash, Baby } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";
import { NameCombinerClient } from "./NameCombinerClient";

const pageTitle = "Couple Name Combiner: Free Ship Name & Wedding Hashtag Maker";
const pageDescription =
    "Combine two names to create cute couple nicknames, viral relationship ship names, wedding hashtags, and baby names instantly! Free couple name generator.";
const pageUrl = "https://www.flamecalculator.in/couple-name-combiner";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "couple name combiner",
        "name combiner for couple",
        "couple name combination",
        "combination name of couple",
        "combine name of couple",
        "name combination generator for couple",
        "couple name combination maker",
        "couple name combiner for baby",
        "couple name combiner for wedding",
        "ship name generator",
    ],
    alternates: {
        canonical: pageUrl,
        languages: {
            "en-US": pageUrl,
            "en-IN": pageUrl,
            "en-GB": pageUrl,
            "x-default": pageUrl,
        },
    },
    openGraph: {
        title: pageTitle,
        description: pageDescription,
        url: pageUrl,
        type: "website",
        siteName: "FLAMES Calculator",
        locale: "en_US",
        alternateLocale: ["en_IN", "en_GB"],
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: pageTitle }],
    },
    twitter: {
        card: "summary_large_image",
        title: pageTitle,
        description: pageDescription,
        images: ["/og-image.jpg"],
    },
};

const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
        {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.flamecalculator.in",
        },
        {
            "@type": "ListItem",
            position: 2,
            name: "Couple Name Combiner",
            item: pageUrl,
        },
    ],
};

const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Couple Name Combiner & Ship Name Generator",
    operatingSystem: "All (Web Browser, iOS, Android, Desktop)",
    browserRequirements: "Requires JavaScript. Requires HTML5.",
    applicationCategory: "EntertainmentApplication",
    url: pageUrl,
    description: pageDescription,
    offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
    },
    featureList: [
        "Instant portmanteau couple name blending algorithm",
        "Relationship ship name generator for social media and Instagram",
        "Wedding hashtag maker with modern celebratory keywords",
        "Syllable-fused blended baby name generator for parents",
        "One-tap copy and WhatsApp verdict sharing",
    ],
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Creative Team",
        url: "https://www.flamecalculator.in",
    },
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "How does the couple name combiner algorithm work?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "The tool uses phonetic syllable splicing and linguistic portmanteau techniques. It divides both names into vowels and consonant roots, merges the starting root of one name with the melodic ending of the other, and creates fluid, natural-sounding hybrid names.",
            },
        },
        {
            "@type": "Question",
            name: "Can I use this couple name combiner for wedding hashtags?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes! The tool automatically converts your top combined names into trendy wedding hashtags such as #PrahulKiShaadi, #TwoHeartsPrahul, and #HappilyEverPrahul, perfect for wedding invitations and Instagram photo dumps.",
            },
        },
        {
            "@type": "Question",
            name: "How do I create unique baby names from parents' names?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Select the 'Baby Names' tab in our tool. It blends the harmonic syllables from both father and mother names to produce modern, pronounceable unisex, boy, and girl names.",
            },
        },
        {
            "@type": "Question",
            name: "What are some famous celebrity couple name examples?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Iconic celebrity ship names include Virushka (Virat Kohli + Anushka Sharma), DeepVeer (Deepika Padukone + Ranveer Singh), Saifeena (Saif Ali Khan + Kareena Kapoor), and Brangelina (Brad Pitt + Angelina Jolie).",
            },
        },
        {
            "@type": "Question",
            name: "Is this couple name combination generator free?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, our couple name combiner is 100% free with unlimited generations, no registration, and instant one-click sharing.",
            },
        },
    ],
};

const CELEBRITY_EXAMPLES = [
    {
        name: "Virushka (Virat Kohli + Anushka Sharma)",
        desc: "First 3 letters of Virat + last 4 letters of Anushka — a balanced phonetic blend.",
        bg: "#fff1f2",
        border: "#fecdd3",
    },
    {
        name: "DeepVeer (Deepika Padukone + Ranveer Singh)",
        desc: "First root syllable of Deepika + second root syllable of Ranveer.",
        bg: "#faf5ff",
        border: "#e9d5ff",
    },
    {
        name: "Saifeena (Saif Ali Khan + Kareena Kapoor)",
        desc: "Full name Saif combined with the melodic suffix of Kareena.",
        bg: "#eff6ff",
        border: "#bfdbfe",
    },
    {
        name: "Brangelina (Brad Pitt + Angelina Jolie)",
        desc: "Classic Hollywood portmanteau combining two iconic first names.",
        bg: "#fffbeb",
        border: "#fde68a",
    },
] as const;

export default function CoupleNameCombinerPage() {
    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <main className="min-h-screen bg-[#fff5f6] text-[#260917]">
                <PageHero
                    breadcrumbs={[{ label: "Couple Name Combiner" }]}
                    eyebrow="Ship names & wedding hashtags"
                    title="Couple name combiner: create ship & baby names"
                    description="Blend two names into couple nicknames, relationship ship names, wedding hashtags, and baby name combinations."
                    align="center"
                />

                <div className="mx-auto max-w-4xl px-6 py-10">
                    <NameCombinerClient />

                    <AdSenseDisplay eager variant="top" className="my-10" />

                    <article className="mt-10 space-y-10 rounded-2xl border border-[#fecdd3] bg-white p-6 leading-relaxed text-[#6d283d] sm:p-10">
                        <section className="space-y-4">
                            <h2 className="flex items-center gap-2 font-serif-display text-2xl font-medium text-[#260917]">
                                <Users className="text-[#be185d]" size={20} strokeWidth={1.5} />
                                How to combine two names into one for a couple
                            </h2>
                            <p>
                                A <strong className="font-medium text-[#260917]">couple name combiner</strong> merges two first names into a composite portmanteau using linguistic syllable splicing rather than random letter shuffling:
                            </p>
                            <ul className="list-disc space-y-2 pl-5 text-sm sm:text-base">
                                <li>
                                    <strong className="font-medium text-[#260917]">Forward blends:</strong> Pairing the opening syllable of Partner 1 with the closing sound of Partner 2 (e.g., <em>Rahul + Priya = Prahul</em>).
                                </li>
                                <li>
                                    <strong className="font-medium text-[#260917]">Reverse blends:</strong> Flipping the order to test alternative rhythm and stress patterns.
                                </li>
                                <li>
                                    <strong className="font-medium text-[#260917]">Vowel harmony:</strong> Balancing vowels and consonants so the combined name pronounces smoothly.
                                </li>
                            </ul>
                        </section>

                        <section className="space-y-4">
                            <h2 className="flex items-center gap-2 font-serif-display text-2xl font-medium text-[#260917]">
                                <Sparkles className="text-[#b45309]" size={20} strokeWidth={1.5} />
                                Celebrity ship name examples
                            </h2>
                            <div className="grid gap-3 sm:grid-cols-2">
                                {CELEBRITY_EXAMPLES.map((ex) => (
                                    <div
                                        key={ex.name}
                                        className="rounded-xl border p-4"
                                        style={{ backgroundColor: ex.bg, borderColor: ex.border }}
                                    >
                                        <div className="text-sm font-medium text-[#260917]">{ex.name}</div>
                                        <p className="mt-1 text-xs leading-relaxed text-[#6d283d]">{ex.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                        <AdSenseDisplay className="my-6 px-0" />

                        <section className="space-y-4">
                            <h2 className="flex items-center gap-2 font-serif-display text-2xl font-medium text-[#260917]">
                                <Hash className="text-[#7e22ce]" size={20} strokeWidth={1.5} />
                                Wedding hashtags (#TheWeddingMerge)
                            </h2>
                            <p>
                                Guests use personalized hashtags across Instagram Stories and photo galleries to gather wedding memories in one feed. The generator formats ready-to-copy templates including <span className="font-mono text-sm text-[#be185d]">#KiShaadi</span>, <span className="font-mono text-sm text-[#be185d]">#GetHitched</span>, and <span className="font-mono text-sm text-[#be185d]">#HappilyEver</span>.
                            </p>
                        </section>

                        <section className="space-y-4">
                            <h2 className="flex items-center gap-2 font-serif-display text-2xl font-medium text-[#260917]">
                                <Baby className="text-[#b45309]" size={20} strokeWidth={1.5} />
                                Combining couple names for baby names
                            </h2>
                            <p>
                                Expecting parents often blend both parents&apos; names into a shared root for their child. Use the <strong className="font-medium text-[#260917]">Baby Names</strong> filter to explore soft vowel endings and pronounceable syllable blends.
                            </p>
                        </section>

                        <AdSenseDisplay className="my-6 px-0" />

                        <section className="space-y-4 border-t border-[#ffe4e6] pt-6">
                            <h2 className="font-serif-display text-2xl font-medium text-[#260917]">
                                Frequently asked questions
                            </h2>
                            <div className="space-y-3 text-sm">
                                {faqSchema.mainEntity.map((faq) => (
                                    <div key={faq.name} className="rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-4">
                                        <h3 className="font-medium text-[#260917]">{faq.name}</h3>
                                        <p className="mt-1 text-[#6d283d]">{faq.acceptedAnswer.text}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </article>
                </div>

                <RelatedToolsSection
                    title="Explore related love games & compatibility calculators"
                    description="Test your relationship dynamics with our suite of love tests, numerology tools, and horoscope matchmakers."
                    items={[
                        {
                            title: "Kundali Matching by Name & Date of Birth",
                            description: "Check 36 Guna Ashtakoota marriage compatibility and horoscope harmony.",
                            href: "/kundali-matching",
                        },
                        {
                            title: "FLAMES Calculator Percentage Meter",
                            description: "Calculate your numerical love percentage alongside classic FLAMES letters.",
                            href: "/flames-percentage-calculator",
                        },
                        {
                            title: "Name Matching for Marriage",
                            description: "Discover name matching for marriage compatibility and phonetic harmony.",
                            href: "/name-matching-for-marriage",
                        },
                        {
                            title: "Retro Name Compatibility Game",
                            description: "Step into our 90s notebook simulator to test phonetic compatibility.",
                            href: "/name-compatibility-game",
                        },
                    ]}
                />
            </main>
        </>
    );
}
