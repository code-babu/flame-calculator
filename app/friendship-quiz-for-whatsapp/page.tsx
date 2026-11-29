import { Suspense } from "react";
import { FriendshipQuizClient } from "./FriendshipQuizClient";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Clock, Calendar, User, Sparkles, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";

const pageTitle = "Friendship Quiz for WhatsApp: Create Secret BFF Dare Quiz Link";
const pageDescription =
    "Create your 2026 friendship quiz for WhatsApp! Test your best friends with 50+ funny dare questions, share secret links, and check your BFF score instantly.";
const pageUrl = "https://www.flamecalculator.in/friendship-quiz-for-whatsapp";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "friendship quiz for whatsapp",
        "friendship dare quiz",
        "whatsapp quiz games",
        "friendship dare",
        "friends dare quiz",
        "friends quiz questions for whatsapp",
        "bff quiz questions",
        "whatsapp status games for friends",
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
            name: "Friendship Quiz for WhatsApp",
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
            name: "How do I create a friendship quiz for WhatsApp?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Pick 5 to 10 curated questions about your favorites, habits, and secrets. Post them onto your WhatsApp status or directly send them into group chats asking friends to reply with their answers.",
            },
        },
        {
            "@type": "Question",
            name: "What are the best types of questions for a BFF quiz?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Questions about your favorite comfort food, biggest pet peeves, dream vacation destination, first impression of each other, and funny shared memories work best.",
            },
        },
    ],
};

export default async function FriendshipQuizForWhatsAppPage({
    searchParams,
}: {
    searchParams: Promise<{ by?: string; a?: string }>;
}) {
    const params = await searchParams;
    const initialBy = params?.by ? decodeURIComponent(params.by).trim() : "";
    const initialA = params?.a ? decodeURIComponent(params.a).trim() : "";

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
                breadcrumbs={[{ label: "Friendship Quiz for WhatsApp" }]}
                eyebrow="WhatsApp Games & Quizzes"
                title={pageTitle}
                description={pageDescription}
                maxWidth="4xl"
            >
                <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-rose-200/15 pt-4 text-xs text-rose-200/80">
                    <span className="flex items-center gap-1.5">
                        <User size={14} strokeWidth={1.5} className="text-[#fb7185]" />
                        Community Editorial
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Calendar size={14} strokeWidth={1.5} className="text-[#fb7185]" />
                        Updated August 2026
                    </span>
                    <span className="flex items-center gap-1.5">
                        <Clock size={14} strokeWidth={1.5} className="text-[#fb7185]" />
                        5 min read
                    </span>
                </div>
            </PageHero>

            <div className="mx-auto max-w-4xl px-4 sm:px-6">
                <AdSenseDisplay eager variant="top" className="mt-8" />
            </div>

            {/* Article Content */}
            <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
                {/* Interactive Friendship Quiz Calculator */}
                <div className="mb-12">
                    <Suspense fallback={<div className="h-48 animate-pulse rounded-2xl bg-[#ffe4e6]/60" />}>
                        <FriendshipQuizClient initialBy={initialBy} initialA={initialA} />
                    </Suspense>
                </div>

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
                                <span>
                                    WhatsApp friendship quizzes spark laughter, revive old memories, and test how well your friends really know you.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-emerald-600" />
                                <span>
                                    Combine trivia with interactive dare games and secret polls for maximum engagement on WhatsApp Stories.
                                </span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <CheckCircle2 size={18} strokeWidth={1.5} className="mt-0.5 shrink-0 text-emerald-600" />
                                <span>
                                    You can also test your friendship compatibility directly using our{" "}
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
                            src="/media/friendship-quiz/friendship-quiz-for-whatsapp-1.webp"
                            alt="Friends creating a WhatsApp friendship quiz together on a smartphone"
                            width={850}
                            height={480}
                            className="w-full object-cover"
                        />
                    </div>

                    {/* Section 1 */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Why WhatsApp Friendship Quizzes Are So Popular
                        </h2>
                        <p>
                            In an era of endless scrolling, interactive WhatsApp status games offer a refreshing way to connect with real friends. Unlike passive social media consumption, a personalized friendship quiz invites direct replies, funny debates, and heartwarming conversations.
                        </p>
                        <p>
                            Whether you want to celebrate International Friendship Day, challenge your childhood bestie, or break the ice in a new group chat, these pre-formatted questions deliver instant entertainment.
                        </p>
                    </section>

                    <div className="overflow-hidden rounded-2xl border border-[#fecdd3] shadow-xs">
                        <Image
                            src="/media/friendship-quiz/friendship-quiz-for-whatsapp-2.webp"
                            alt="Sample quiz questions for best friends on mobile chat"
                            width={850}
                            height={480}
                            className="w-full object-cover"
                        />
                    </div>

                    <AdSenseDisplay className="my-6 px-0" />

                    {/* Section 2: Copyable Quiz Template */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Top 10 &ldquo;How Well Do You Know Me?&rdquo; Questions
                        </h2>
                        <p>
                            Copy and paste this ready-to-use template directly into your WhatsApp status:
                        </p>

                        <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-xs">
                            <ol className="tabular-nums list-decimal space-y-2.5 pl-5 font-mono text-sm text-[#260917]">
                                <li>What is my exact birthdate?</li>
                                <li>What is my all-time favorite midnight comfort food?</li>
                                <li>Am I an early bird or a night owl?</li>
                                <li>What is my biggest irrational fear?</li>
                                <li>Where is my dream travel destination?</li>
                                <li>Who is my current celebrity crush?</li>
                                <li>What was your very first impression of me?</li>
                                <li>What is one secret we share that nobody else knows?</li>
                                <li>If we were stranded on a deserted island, what role would I play?</li>
                                <li>On a scale of 1 to 10, how strong is our BFF bond?</li>
                            </ol>
                        </div>
                    </section>

                    <div className="overflow-hidden rounded-2xl border border-[#fecdd3] shadow-xs">
                        <Image
                            src="/media/friendship-quiz/friendship-quiz-for-whatsapp-3.webp"
                            alt="Friends laughing while reviewing quiz score results"
                            width={850}
                            height={480}
                            className="w-full object-cover"
                        />
                    </div>

                    {/* Section 3 */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display text-2xl font-semibold tracking-tight text-[#260917] sm:text-3xl">
                            Testing Friendship with the FLAMES Calculator
                        </h2>
                        <p>
                            Did you know that the letter <strong className="font-semibold text-[#260917]">F</strong> in the FLAMES acronym stands for{" "}
                            <em>Friends</em>? In the classic paper-and-pen game, discovering whether you and someone share a genuine friendship bond was just as thrilling as testing for romance.
                        </p>
                        <p>
                            Try our free online{" "}
                            <Link
                                href="/"
                                className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]"
                            >
                                FLAMES Calculator
                            </Link>{" "}
                            to discover if your bond lands on Friends, Affection, or Soulmates!
                        </p>
                    </section>
                </article>
            </div>

            <RelatedToolsSection />
        </main>
    );
}
