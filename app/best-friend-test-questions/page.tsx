import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Clock, Calendar, User, Sparkles, CheckCircle2, Users } from "lucide-react";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";

const pageTitle = "Best Friend Test Questions: 50+ Deep, Funny & Memorable Prompts";
const pageDescription =
    "Discover the ultimate collection of best friend test questions to strengthen bonds, spark laughter, and test how well your BFF really knows you.";
const pageUrl = "https://www.flamecalculator.in/best-friend-test-questions";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "best friend test questions",
        "bff quiz questions",
        "friendship compatibility test",
        "how well do you know me questions",
        "game night questions for friends",
    ],
    alternates: {
        canonical: pageUrl,
    },
    openGraph: {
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
    dateModified: new Date().toISOString(),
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
        <main className="min-h-screen bg-slate-50/50 text-slate-800">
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

            {/* Header Hero */}
            <header className="border-b border-pink-100/60 bg-gradient-to-b from-indigo-50/70 via-white to-transparent px-5 pb-14 pt-32 sm:pt-36">
                <div className="mx-auto max-w-4xl">
                    <nav className="mb-6 flex items-center gap-2 text-sm font-medium text-slate-500">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-1 text-pink-600 transition hover:text-pink-700"
                        >
                            <ArrowLeft size={16} /> Home
                        </Link>
                        <span>/</span>
                        <span className="text-slate-700">Best Friend Test</span>
                    </nav>

                    <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 px-3.5 py-1 text-xs font-semibold text-indigo-700 shadow-2xs">
                        <Users size={14} /> Friendship &amp; Bonding
                    </div>

                    <h1 className="mt-4 font-poppins text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        {pageTitle}
                    </h1>

                    <p className="mt-5 font-inter text-lg leading-relaxed text-slate-600">
                        {pageDescription}
                    </p>

                    <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-slate-200/60 pt-4 font-inter text-xs text-slate-500">
                        <span className="flex items-center gap-1.5">
                            <User size={14} className="text-indigo-600" /> Editorial Team
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Calendar size={14} className="text-indigo-600" /> Updated August 2026
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Clock size={14} className="text-indigo-600" /> 6 min read
                        </span>
                    </div>
                </div>
            </header>

            {/* Article Body */}
            <div className="mx-auto max-w-4xl px-5 py-12 sm:px-6">
                <article className="space-y-10 font-inter text-base leading-relaxed text-slate-700 sm:text-lg">
                    {/* Key Takeaways */}
                    <div className="rounded-3xl border border-indigo-200 bg-gradient-to-br from-indigo-50/80 via-white to-pink-50/50 p-6 shadow-sm sm:p-8">
                        <div className="flex items-center gap-2 font-poppins text-lg font-bold text-slate-900">
                            <Sparkles className="text-indigo-600" size={20} />
                            Key Highlights
                        </div>
                        <ul className="mt-4 space-y-2.5 font-inter text-sm sm:text-base text-slate-700">
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-indigo-600" />
                                <span>Structured questions foster deeper platonic vulnerability, shared laughter, and nostalgic appreciation.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-indigo-600" />
                                <span>The prompts range from daily trivia and quirky habits to profound emotional aspirations.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-indigo-600" />
                                <span>Curious about your name dynamic? Test your names on our <Link href="/#calculator" className="font-semibold text-pink-600 underline underline-offset-4">FLAMES Calculator</Link>.</span>
                            </li>
                        </ul>
                    </div>

                    <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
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
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Why Testing Friendship Knowledge Deepens Connection
                        </h2>
                        <p>
                            True friendship thrives on active curiosity. While we often assume we know everything about our closest friends, our habits, dreams, and perspectives evolve over time. Taking a friendly quiz allows you to rediscover each other in a joyful, zero-pressure setting.
                        </p>
                    </section>

                    <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
                        <Image
                            src="/media/best-friend/best-friend-test-questions-2.webp"
                            alt="A notebook with handwritten friendship test questions and coffee mugs"
                            width={850}
                            height={480}
                            className="w-full object-cover"
                        />
                    </div>

                    {/* Section 2: Level 1 Questions */}
                    <section className="space-y-4">
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Level 1: Daily Habits &amp; Personal Trivia
                        </h2>
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                            <ol className="list-decimal space-y-2.5 pl-5 font-inter text-sm sm:text-base text-slate-800">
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

                    <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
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
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Level 2: Deep Emotions &amp; Shared Memories
                        </h2>
                        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                            <ol className="list-decimal space-y-2.5 pl-5 font-inter text-sm sm:text-base text-slate-800">
                                <li>What was your exact first impression when we first met?</li>
                                <li>What is the funniest memory we have ever shared together?</li>
                                <li>What is my biggest life dream for the next 5 years?</li>
                                <li>When was the last time you saw me cry, and why?</li>
                                <li>What is one quality in me that you admire the most?</li>
                                <li>If you could give me one piece of life advice, what would it be?</li>
                            </ol>
                        </div>
                    </section>

                    <div className="overflow-hidden rounded-3xl border border-slate-200 shadow-sm">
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
                        <h2 className="font-poppins text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                            Calculate Your Friendship Destiny
                        </h2>
                        <p>
                            Want to test your names in the classic relationship game? Use our free <Link href="/#calculator" className="font-semibold text-pink-600 underline underline-offset-4">FLAMES Calculator</Link> to check your compatibility score right now!
                        </p>
                    </section>
                </article>
            </div>

            <RelatedToolsSection />
        </main>
    );
}
