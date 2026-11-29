import type { Metadata } from "next";
import Link from "next/link";
import { Flame, Sparkles, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import { AdSenseDisplay } from "@/components/ads";
import { WhatsappDareHubClient } from "./WhatsappDareHubClient";

const pageTitle = "WhatsApp Dare Games Link with Answers for Friends & Crush";
const pageDescription =
    "Best WhatsApp dare games links with answers for crush, boyfriend, girlfriend, and best friends. Create custom interactive WhatsApp dare links with instant reveal!";
const pageUrl = "https://www.flamecalculator.in/whatsapp-dare-games";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    keywords: [
        "dare games link for whatsapp with answers",
        "dare games for whatsapp",
        "whatsapp dare games",
        "dare game for whatsapp link",
        "whatsapp dare questions",
        "dare game link for whatsapp",
        "dare questions for whatsapp",
        "dare for whatsapp",
        "dare games for whatsapp with answers",
        "love dare game for whatsapp",
        "whatsapp dare games with answers",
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
            name: "WhatsApp Dare Games",
            item: pageUrl,
        },
    ],
};

const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "WhatsApp Dare Games Generator with Answers",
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
        "Curated interactive WhatsApp dare games with instant answers",
        "Crush & love dares, best friend loyalty challenges, and number emoji games",
        "One-click copy to clipboard formatted for WhatsApp chat forwarding",
        "Instant personal WhatsApp status dare link creator",
        "100% free with no app downloads or sign-up required",
    ],
    author: {
        "@type": "Organization",
        name: "FLAMES Calculator Entertainment Team",
        url: "https://www.flamecalculator.in",
    },
};

const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
        {
            "@type": "Question",
            name: "How do WhatsApp dare game links work?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "You generate a personalized dare link using your name and post it to your WhatsApp Status or send it directly to your friends. When they click the link, they enter their name and secretly test their compatibility or answer questions with instant results.",
            },
        },
        {
            "@type": "Question",
            name: "Can I use these WhatsApp dare questions for my crush?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes! Our 'Crush & Love Dares' category features playful, romantic, and lighthearted questions specifically written to break the ice and reveal mutual feelings without awkwardness.",
            },
        },
        {
            "@type": "Question",
            name: "What are 1-to-5 number dares with answers?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Number dares are popular social games where you ask your friend to pick a number (e.g., from 1 to 5). Once they reply with their number, you send them the corresponding secret dare action (such as sending a selfie, confessing a secret, or treating you).",
            },
        },
        {
            "@type": "Question",
            name: "Is it completely free to create custom WhatsApp dare links?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "Yes, our WhatsApp dare generator and curated question sets are 100% free with zero registration, payments, or third-party app installations required.",
            },
        },
        {
            "@type": "Question",
            name: "Can my friends see who else answered the dare?",
            acceptedAnswer: {
                "@type": "Answer",
                text: "No, all answers and responses are completely private and client-side, ensuring complete confidentiality for everyone participating.",
            },
        },
    ],
};

export default function WhatsappDareGamesPage() {
    return (
        <div className="min-h-screen bg-[#fff5f6] text-[#260917]">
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

            <PageHero
                breadcrumbs={[{ label: "WhatsApp Dare Games" }]}
                eyebrow="Social Games & Quizzes"
                title={pageTitle}
                description="Discover the ultimate collection of WhatsApp dare games links with answers! Choose from romantic crush dares, funny best-friend challenges, and number dares, or create your personal custom dare link in 10 seconds."
                maxWidth="4xl"
            />

            <main className="mx-auto max-w-4xl space-y-10 px-4 py-12 sm:px-6">
                {/* Interactive Client Hub Component */}
                <WhatsappDareHubClient />

                {/* Responsive Display Ad Unit */}
                <AdSenseDisplay eager variant="top" className="my-4" />

                {/* Editorial Content Section */}
                <article className="space-y-8 rounded-2xl border border-[#fecdd3] bg-white p-6 text-[#6d283d] shadow-xs sm:p-10">
                    {/* Section 1 */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display flex items-center gap-2.5 text-xl font-semibold text-[#260917] sm:text-2xl">
                            <Sparkles className="shrink-0 text-[#be185d]" size={20} strokeWidth={1.5} />
                            <span>Popular WhatsApp Dare Games Categories (With Ready Answers)</span>
                        </h2>
                        <p className="leading-relaxed">
                            WhatsApp dare games are the modern successor to nostalgic 90s school notebook games. Rather than passing folded slips
                            of paper across classrooms, friends and couples now share challenges, truth-or-dare questions, and status quizzes
                            directly across WhatsApp, Instagram DMs, and Snapchat.
                        </p>
                        <p className="leading-relaxed">
                            To make your conversations thrilling, our collection is curated into four high-engagement categories:
                        </p>
                        <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed sm:text-base">
                            <li>
                                <strong className="font-semibold text-[#260917]">Crush &amp; Romance Dares:</strong> Playful questions designed to test romantic chemistry, find out who someone likes, and trigger sweet voice-note confessions.
                            </li>
                            <li>
                                <strong className="font-semibold text-[#260917]">Best Friend Loyalty Dares:</strong> Questions testing shared memories, inside jokes, and squad loyalty.
                            </li>
                            <li>
                                <strong className="font-semibold text-[#260917]">Funny &amp; Embarrassing Truths:</strong> Dares asking for camera-roll screenshots, impromptu vocal recordings, and childhood confessions.
                            </li>
                            <li>
                                <strong className="font-semibold text-[#260917]">Number Games (1 to 5):</strong> Classic status games where friends select a number and must fulfill the pre-written hidden rule.
                            </li>
                        </ul>
                    </section>

                    <AdSenseDisplay className="my-6 px-0" />

                    {/* Section 2: How custom link works */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display flex items-center gap-2.5 text-xl font-semibold text-[#260917] sm:text-2xl">
                            <Flame className="shrink-0 text-[#be185d]" size={20} strokeWidth={1.5} />
                            <span>How to Create Your Own Custom WhatsApp Dare Game Link</span>
                        </h2>
                        <p className="leading-relaxed">
                            Want to see who secretly tests their relationship destiny with you? You can generate your personal link in three easy steps:
                        </p>
                        <div className="grid gap-4 pt-1 sm:grid-cols-3">
                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-4">
                                <div className="tabular-nums mb-1.5 text-sm font-semibold text-[#260917]">
                                    Step 1: Enter Name
                                </div>
                                <p className="text-xs leading-relaxed text-[#6d283d]">
                                    Enter your first name on our{" "}
                                    <Link href="/dare" className="font-semibold text-[#be185d] underline underline-offset-4 hover:text-[#9f1239]">
                                        WhatsApp Dare page
                                    </Link>{" "}
                                    to generate your unique link.
                                </p>
                            </div>
                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-4">
                                <div className="tabular-nums mb-1.5 text-sm font-semibold text-[#260917]">
                                    Step 2: Share on Status
                                </div>
                                <p className="text-xs leading-relaxed text-[#6d283d]">
                                    Post your link to your WhatsApp Status or group chat with a caption like{" "}
                                    <em>&quot;Test your compatibility with me!&quot;</em>
                                </p>
                            </div>
                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-4">
                                <div className="tabular-nums mb-1.5 text-sm font-semibold text-[#260917]">
                                    Step 3: Enjoy Reactions
                                </div>
                                <p className="text-xs leading-relaxed text-[#6d283d]">
                                    Friends enter their names and receive instant compatibility verdicts and witty roasts!
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* Section 3: Why Dares Go Viral */}
                    <section className="space-y-4">
                        <h2 className="font-serif-display flex items-center gap-2.5 text-xl font-semibold text-[#260917] sm:text-2xl">
                            <Users className="shrink-0 text-[#be185d]" size={20} strokeWidth={1.5} />
                            <span>Why WhatsApp Dare Games Go Viral on Status &amp; Stories</span>
                        </h2>
                        <p className="leading-relaxed">
                            Social psychologists note that dare games tap into three fundamental human triggers:{" "}
                            <strong className="font-semibold text-[#260917]">curiosity</strong>,{" "}
                            <strong className="font-semibold text-[#260917]">validation</strong>, and{" "}
                            <strong className="font-semibold text-[#260917]">playful gossip</strong>. When a user posts a status dare:
                        </p>
                        <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed sm:text-base">
                            <li>It gives silent admirers a risk-free excuse to strike up a conversation in private messages.</li>
                            <li>It breaks the ice without the vulnerability of a direct confession.</li>
                            <li>
                                The funny roast verdict at the end encourages the participant to forward the challenge to their own squad,
                                creating a natural word-of-mouth loop.
                            </li>
                        </ol>
                    </section>

                    <AdSenseDisplay className="my-6 px-0" />

                    {/* Section 4: FAQ */}
                    <section className="space-y-4 border-t border-[#ffe4e6] pt-6">
                        <h2 className="font-serif-display text-xl font-semibold text-[#260917] sm:text-2xl">
                            Frequently Asked Questions (FAQ)
                        </h2>

                        <div className="space-y-4 text-sm">
                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="mb-1.5 font-semibold text-[#260917]">
                                    How do WhatsApp dare game links work?
                                </h3>
                                <p className="leading-relaxed text-[#6d283d]">
                                    You generate a personal dare link with your name, share it to your WhatsApp Status, and friends tap it to play
                                    and reveal their secret compatibility results.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="mb-1.5 font-semibold text-[#260917]">
                                    Can I use these WhatsApp dare questions for my crush?
                                </h3>
                                <p className="leading-relaxed text-[#6d283d]">
                                    Yes! The Crush &amp; Love dares category contains sweet, romantic prompts that make flirting fun and effortless.
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="mb-1.5 font-semibold text-[#260917]">
                                    What are 1-to-5 number dares with answers?
                                </h3>
                                <p className="leading-relaxed text-[#6d283d]">
                                    You ask someone to pick any number between 1 and 5. Once they choose, you reply with the pre-determined action
                                    (e.g., number 1 = send a photo, number 2 = tell a secret).
                                </p>
                            </div>

                            <div className="rounded-2xl border border-[#fecdd3] bg-[#fff5f6]/70 p-5">
                                <h3 className="mb-1.5 font-semibold text-[#260917]">
                                    Is it completely free to create custom WhatsApp dare links?
                                </h3>
                                <p className="leading-relaxed text-[#6d283d]">
                                    Yes, our WhatsApp dare generator and question catalog are 100% free with no apps or signups needed.
                                </p>
                            </div>
                        </div>
                    </section>
                </article>
            </main>

            <RelatedToolsSection
                title="Explore Related Social Games & Love Calculators"
                description="Keep the party going with our complete collection of WhatsApp quizzes, retro games, and couple utilities."
                items={[
                    {
                        title: "FLAMES WhatsApp Dare Link Generator",
                        description:
                            "Create your personal FLAMES dare link for WhatsApp status and challenge friends or crush to test their compatibility.",
                        href: "/dare",
                    },
                    {
                        title: "Love Calculator by Name (Percentage Score)",
                        description:
                            "Calculate real love percentage by name online with animated heart score, compatibility factors, and roast verdict.",
                        href: "/love-calculator-by-name",
                    },
                    {
                        title: "Couple Name Combiner & Ship Name Maker",
                        description:
                            "Combine two names to create cute couple nicknames, trending relationship ship names, wedding hashtags, and baby names.",
                        href: "/couple-name-combiner",
                    },
                    {
                        title: "Best Friend Test Questions for WhatsApp",
                        description:
                            "Challenge your best friends to see who knows your secrets, childhood stories, and favorites best.",
                        href: "/best-friend-test-questions",
                    },
                ]}
            />
        </div>
    );
}
