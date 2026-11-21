import type { Metadata } from "next";
import Link from "next/link";
import { 
    Sparkles, 
    Heart, 
    Users, 
    Hash, 
    Baby, 
    BookOpen, 
    CheckCircle2, 
    HelpCircle 
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";
import { NameCombinerClient } from "./NameCombinerClient";

const pageTitle = "Couple Name Combiner: Create Cute Ship & Baby Names Online";
const pageDescription =
    "Combine two names to generate unique couple nicknames, relationship ship names, hashtag ideas, and baby names instantly. Free cute couple name generator!";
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

            <main className="min-h-screen bg-slate-50/50 py-10 px-4 sm:px-6">
                <div className="mx-auto max-w-4xl">
                    <Breadcrumbs
                        items={[
                            { label: "Home", href: "/" },
                            { label: "Couple Name Combiner", href: "/couple-name-combiner" },
                        ]}
                    />

                    {/* Hero Header */}
                    <div className="mt-6 mb-8 text-center space-y-3">
                        <div className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-pink-50 px-3.5 py-1 text-xs font-semibold text-pink-700">
                            <Sparkles size={14} /> Cute Ship Names &amp; Wedding Hashtags
                        </div>

                        <h1 className="font-poppins text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                            Couple Name Combiner: Create Cute Ship &amp; Baby Names
                        </h1>

                        <p className="mx-auto max-w-2xl font-inter text-sm sm:text-base text-slate-600 leading-relaxed">
                            Combine two names to generate aesthetic <strong>couple nicknames</strong>, trending 
                            <strong> relationship ship names</strong>, unique <strong>wedding hashtags</strong>, and 
                            harmonious <strong>baby names</strong> in seconds!
                        </p>
                    </div>

                    {/* Interactive Tool Component */}
                    <NameCombinerClient />

                    {/* Responsive Display Ad Unit */}
                    <AdSenseDisplay className="my-10" />

                    {/* Editorial Content Section */}
                    <article className="mt-14 space-y-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm font-inter text-slate-700 leading-relaxed">
                        {/* Section 1 */}
                        <section className="space-y-4">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <Users className="text-pink-600" size={22} /> How to Combine Two Names to Make One for a Couple
                            </h2>
                            <p>
                                A <strong>couple name combiner</strong> (often known as a <em>ship name generator</em>) merges two individuals&apos; 
                                first names into a seamless composite portmanteau. From fandom shipping on social media to high-profile celebrity 
                                couples, combining names is a playful, romantic way to celebrate unity and shared identity.
                            </p>
                            <p>
                                Creating a great couple name combination relies on linguistic phonetics rather than random letter shuffling:
                            </p>
                            <ul className="list-disc list-inside space-y-2 pl-2">
                                <li><strong>Forward Blends:</strong> Taking the first syllable or half of Partner 1 and fusing it with the second half of Partner 2 (e.g., <em>Rahul + Priya = Prahul</em>).</li>
                                <li><strong>Reverse Blends:</strong> Inverting the order to test phonetic rhythm (e.g., <em>Priya + Rahul = Riya</em>).</li>
                                <li><strong>Vowel Harmony:</strong> Balancing consonants and vowels so the composite rolls smoothly off the tongue without harsh phonetic stops.</li>
                            </ul>
                        </section>

                        {/* Section 2: Celebrity Inspirations */}
                        <section className="space-y-4">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <Sparkles className="text-amber-500" size={22} /> Popular Celebrity Ship Name Combinations for Inspiration
                            </h2>
                            <p>
                                Pop culture has popularized some of the most memorable couple name mashups in history. Here are famous examples 
                                demonstrating different combination formulas:
                            </p>

                            <div className="grid gap-3 sm:grid-cols-2 mt-2">
                                <div className="rounded-2xl border border-pink-100 bg-pink-50/40 p-4">
                                    <div className="font-poppins font-bold text-slate-900 text-sm">
                                        🏏 Virushka (Virat Kohli + Anushka Sharma)
                                    </div>
                                    <p className="text-xs text-slate-600 mt-1">
                                        Formula: First 3 letters of <em>Virat</em> + last 4 letters of <em>Anushka</em>. A timeless, balanced Hindi blend.
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-purple-100 bg-purple-50/40 p-4">
                                    <div className="font-poppins font-bold text-slate-900 text-sm">
                                        🎬 DeepVeer (Deepika Padukone + Ranveer Singh)
                                    </div>
                                    <p className="text-xs text-slate-600 mt-1">
                                        Formula: First root syllable of <em>Deepika</em> + second root syllable of <em>Ranveer</em>. Energetic and punchy.
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-blue-100 bg-blue-50/40 p-4">
                                    <div className="font-poppins font-bold text-slate-900 text-sm">
                                        👑 Saifeena (Saif Ali Khan + Kareena Kapoor)
                                    </div>
                                    <p className="text-xs text-slate-600 mt-1">
                                        Formula: Full name of <em>Saif</em> combined with the melodic feminine suffix of <em>Kareena</em>.
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-rose-100 bg-rose-50/40 p-4">
                                    <div className="font-poppins font-bold text-slate-900 text-sm">
                                        🌟 Brangelina (Brad Pitt + Angelina Jolie)
                                    </div>
                                    <p className="text-xs text-slate-600 mt-1">
                                        The original Hollywood mega-ship that turned couple name combinations into global media phenomena.
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Section 3: Wedding Hashtags */}
                        <section className="space-y-4">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <Hash className="text-purple-600" size={22} /> Couple Name Combiner for Wedding Hashtags (#TheWeddingMerge)
                            </h2>
                            <p>
                                In modern Indian and Western weddings, having a personalized couple hashtag is an indispensable tradition. 
                                Guests use it across Instagram Stories, Reels, and photo galleries to aggregate all wedding memories in one place.
                            </p>
                            <p>
                                Our generator creates ready-to-copy hashtag templates including:
                            </p>
                            <ul className="list-disc list-inside space-y-2 pl-2">
                                <li><strong>#KiShaadi &amp; #Weds:</strong> Traditional Indian celebration tags (e.g., <em>#PrahulKiShaadi</em>).</li>
                                <li><strong>#GetHitched &amp; #TiesTheKnot:</strong> Modern celebratory event tags.</li>
                                <li><strong>#HappilyEver:</strong> Timeless romantic fairytale aesthetics for photo captions.</li>
                            </ul>
                        </section>

                        {/* Section 4: Baby Names */}
                        <section className="space-y-4">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <Baby className="text-amber-600" size={22} /> Combining Couple Names for Unique Baby Names
                            </h2>
                            <p>
                                Expecting parents frequently look for meaningful ways to honor both mother and father by combining their names 
                                for their newborn child. 
                            </p>
                            <p>
                                By using the <strong>Baby Names</strong> tab in our generator, you can view soft, melodious portmanteaus designed 
                                specifically for boys and girls. For example, parents <em>Aman</em> and <em>Rhea</em> might discover modern names like 
                                <em>Amara</em>, <em>Rehan</em>, or <em>Ariya</em> that carry family roots while remaining fresh and international.
                            </p>
                        </section>

                        {/* Section 5: FAQ */}
                        <section className="space-y-6 pt-4 border-t border-slate-100">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900">
                                Frequently Asked Questions (FAQ)
                            </h2>

                            <div className="space-y-4 text-sm">
                                <div className="rounded-xl border border-slate-200/80 p-4">
                                    <h3 className="font-poppins font-semibold text-slate-900 mb-1">
                                        How does the couple name combiner generate names?
                                    </h3>
                                    <p className="text-slate-600">
                                        The tool parses the linguistic roots and syllables of both names, merging the prefix of one with the suffix of the other, 
                                        adjusting vowels for phonetic fluidity, and producing harmonious ship and baby names.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-200/80 p-4">
                                    <h3 className="font-poppins font-semibold text-slate-900 mb-1">
                                        Can I use this couple name combiner for wedding hashtags?
                                    </h3>
                                    <p className="text-slate-600">
                                        Yes! The tool automatically formats wedding hashtags pairing your combined names with popular tags like #KiShaadi, #Forever, and #GetHitched.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-200/80 p-4">
                                    <h3 className="font-poppins font-semibold text-slate-900 mb-1">
                                        Can I combine names for baby boy or baby girl names?
                                    </h3>
                                    <p className="text-slate-600">
                                        Yes. By clicking the Baby Names filter, the tool emphasizes harmonious vowel endings and soft consonant transitions suitable for modern baby names.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-200/80 p-4">
                                    <h3 className="font-poppins font-semibold text-slate-900 mb-1">
                                        Is this name combination tool free to use?
                                    </h3>
                                    <p className="text-slate-600">
                                        100% free with no registration or limits. Generate as many combinations as you like and share them instantly on WhatsApp.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </article>

                    {/* Related Tools Navigation */}
                    <div className="mt-12">
                        <RelatedToolsSection
                            title="Explore Related Love Games &amp; Compatibility Calculators"
                            description="Test your relationship dynamics with our suite of viral love tests, numerology tools, and horoscope matchmakers."
                            items={[
                                {
                                    title: "Kundali Matching by Name & Date of Birth",
                                    description: "Check authentic 36 Guna Ashtakoota marriage compatibility, inspect Nadi and Bhakoot doshas, and view detailed horoscope harmony.",
                                    href: "/kundali-matching",
                                },
                                {
                                    title: "FLAMES Calculator Percentage Meter",
                                    description: "Calculate your numerical love percentage (0% to 100%) alongside classic FLAMES letters with our animated radial meter.",
                                    href: "/flames-percentage-calculator",
                                },
                                {
                                    title: "Name Matching for Marriage",
                                    description: "Discover the art of name matching for marriage compatibility, sound vibrations, and relationship harmony.",
                                    href: "/name-matching-for-marriage",
                                },
                                {
                                    title: "Retro Name Compatibility Game",
                                    description: "Step into our nostalgic 90s notebook simulator to calculate phonetic compatibility, letter harmony, and relationship fate.",
                                    href: "/name-compatibility-game",
                                },
                            ]}
                        />
                    </div>
                </div>
            </main>
        </>
    );
}
