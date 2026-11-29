import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Clock, Calendar, User, Sparkles, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";

const pageTitle = "Best Friend Test Questions: 100+ Deep, Funny & Dare BFF Quiz Ideas";
const pageDescription =
    "Discover 100+ best friend test questions! From funny & embarrassing to deep emotional trivia, test how well your BFF really knows you on WhatsApp or in person.";
const pageUrl = "https://www.flamecalculator.in/best-friend-test-questions";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "best friend test questions",
        "bff quiz questions",
        "how well do you know me questions",
        "friendship test questions",
        "best friend quiz",
        "questions for best friends on whatsapp",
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
        locale: "en_US",
        alternateLocale: ["en_IN", "en_GB"],
        title: pageTitle,
        description: pageDescription,
        url: pageUrl,
        type: "article",
        siteName: "FLAMES Calculator",
        images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: pageTitle }],
    },
    twitter: {
        card: "summary_large_image",
        title: pageTitle,
        description: pageDescription,
        images: ["/og-image.jpg"],
    },
};

const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: pageTitle,
    description: pageDescription,
    url: pageUrl,
    image: "https://www.flamecalculator.in/og-image.jpg",
    datePublished: "2026-08-05T00:00:00+00:00",
    dateModified: "2026-09-04T00:00:00+00:00",
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Editorial Team",
        url: "https://www.flamecalculator.in",
    },
    publisher: {
        "@type": "Organization",
        name: "FLAMES Calculator",
        url: "https://www.flamecalculator.in",
        logo: {
            "@type": "ImageObject",
            url: "https://www.flamecalculator.in/apple-touch-icon.png",
        },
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
            name: "Best Friend Test Questions",
            item: pageUrl,
        },
    ],
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "How do you score a best friend test?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Assign 1 point for every accurate answer across 15 to 20 questions. Scores above 80% indicate an unbreakable bond.",
            },
        },
        {
            "@type": "Question",
            name: "Can I test friend compatibility with FLAMES?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, our FLAMES Calculator tests name harmony where 'F' stands for Friends and 'A' for Affection.",
            },
        },
    ],
};

export default function BestFriendTestQuestionsPage() {
    return (
        <main className="min-h-screen bg-[#fff5f6] text-[#260917]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />

            <PageHero
                breadcrumbs={[{ label: "Best Friend Test Questions" }]}
                eyebrow="Friendship & Bonding"
                title={pageTitle}
                description={pageDescription}
                maxWidth="4xl"
            >
                <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-rose-200/15 pt-4 text-xs text-rose-200/80">
                    <span className="flex items-center gap-1.5">
                        <User size={14} strokeWidth={1.5} className="text-[#fb7185]" />
                        Editorial Team
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Calendar size={14} strokeWidth={1.5} className="text-[#fb7185]" />
                        Updated August 2026
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Clock size={14} strokeWidth={1.5} className="text-[#fb7185]" />
                        6 min read
                    </span>
                </div>
            </PageHero>

            <div className="mx-auto max-w-4xl px-4 sm:px-6">
                <AdSenseDisplay eager variant="top" className="mt-8" />
            </div>

            {/* Article Body */}
            <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
                <article className="space-y-10 text-base leading-relaxed text-[#6d283d] sm:text-lg">
                    {/* Key Takeaways */}
                    <div className="rounded-2xl border border-[#fecdd3] border-l-4 border-l-[#be185d] bg-[#fff1f2] p-6 sm:p-8">
                        <div className="font-serif-display flex items-center gap-2 text-lg font-semibold text-[#260917]">
                            <Sparkles className="text-[#be185d]" size={18} strokeWidth={1.5} />
                            Key Highlights
                        </div>
                        <ul className="mt-4 space-y-2.5 text-sm text-[#6d283d] sm:text-base">
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-emerald-600" />
                                <span>Structured questions foster deeper platonic vulnerability, shared laughter, and nostalgic appreciation.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-emerald-600" />
                                <span>The prompts range from daily trivia and quirky habits to profound emotional aspirations.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-emerald-600" />
                                <span>
                                    Curious about your name dynamic? Test your names on our{" "}
                                    <Link
                                        href="/"
                                        className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                                    >
                                        FLAMES Calculator
                                    </Link>
                                    .
                                </span>
                            </li>
                        </ul>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-[#fecdd3] shadow-xs">
                        <Image
                            src="/media/best-friend/best-friend-test-questions-1.webp"
                            alt="Two best friends laughing while taking a friendship quiz on a couch"
                            width={850}
                            height={480}
                            className="w-full object-cover"
                        />
                    </div>

                    {/* Section 1 */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Why Testing Friendship Knowledge Deepens Connection
                        </h2>
                        <p>
                            True friendship thrives on active curiosity. While we often assume we know everything about our closest friends, our habits, dreams, and perspectives evolve over time. Taking a friendly quiz allows you to rediscover each other in a joyful, zero-pressure setting.
                        </p>
                    </section>

                    <div className="overflow-hidden rounded-2xl border border-[#fecdd3] shadow-xs">
                        <Image
                            src="/media/best-friend/best-friend-test-questions-2.webp"
                            alt="A notebook with handwritten friendship test questions and coffee mugs"
                            width={850}
                            height={480}
                            className="w-full object-cover"
                        />
                    </div>

                    <AdSenseDisplay className="my-6 px-0" />

                    {/* Section 2: Level 1 Questions */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Level 1: Daily Habits &amp; Personal Trivia
                        </h2>
                        <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs">
                            <ol className="tabular-nums list-decimal space-y-2.5 pl-5 text-sm text-[#260917] sm:text-base">
                                <li>What is my exact birthday and zodiac sign?</li>
                                <li>How do I take my morning coffee or tea?</li>
                                <li>What is my ultimate comfort meal when I am feeling down?</li>
                                <li>Who was my very first celebrity crush?</li>
                                <li>What is my biggest everyday pet peeve?</li>
                                <li>Which movie or TV series can I rewatch endlessly?</li>
                                <li>Am I an introvert, extrovert, or ambivert?</li>
                                <li>What is the one household chore I hate the most?</li>
                            </ol>
                        </div>
                    </section>

                    <div className="overflow-hidden rounded-2xl border border-[#fecdd3] shadow-xs">
                        <Image
                            src="/media/best-friend/best-friend-test-questions-3.webp"
                            alt="Friends sharing stories around a campfire"
                            width={850}
                            height={480}
                            className="w-full object-cover"
                        />
                    </div>

                    {/* Section 3: Level 2 Deep Questions */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Level 2: Deep Emotions &amp; Shared Memories
                        </h2>
                        <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs">
                            <ol className="tabular-nums list-decimal space-y-2.5 pl-5 text-sm text-[#260917] sm:text-base">
                                <li>What was your exact first impression when we first met?</li>
                                <li>What is the funniest memory we have ever shared together?</li>
                                <li>What is my biggest life dream for the next 5 years?</li>
                                <li>When was the last time you saw me cry, and why?</li>
                                <li>What is one quality in me that you admire the most?</li>
                                <li>If you could give me one piece of life advice, what would it be?</li>
                            </ol>
                        </div>
                    </section>

                    <div className="overflow-hidden rounded-2xl border border-[#fecdd3] shadow-xs">
                        <Image
                            src="/media/best-friend/best-friend-test-questions-4.webp"
                            alt="Two best friends taking a selfie and smiling outdoors"
                            width={850}
                            height={480}
                            className="w-full object-cover"
                        />
                    </div>

                    {/* Section 4 */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Calculate Your Friendship Destiny
                        </h2>
                        <p>
                            Want to test your names in the classic relationship game? Use our free{" "}
                            <Link
                                href="/"
                                className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                            >
                                FLAMES Calculator
                            </Link>{" "}
                            to check your compatibility score right now!
                        </p>
                    </section>
                </article>
            </div>

            <RelatedToolsSection />
        </main>
    );
}
