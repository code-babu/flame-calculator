import type { Metadata } from "next";
import Link from "next/link";
import { 
    Flame, 
    Sparkles, 
    Heart, 
    Users, 
    CheckCircle2, 
    BookOpen, 
    HelpCircle, 
    Smile, 
    ArrowRight 
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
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
                            { label: "WhatsApp Dare Games", href: "/whatsapp-dare-games" },
                        ]}
                    />

                    {/* Hero Header */}
                    <div className="mt-6 mb-8 text-center space-y-3">
                        <div className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-3.5 py-1 text-xs font-semibold text-purple-700">
                            <Flame size={14} className="text-purple-600 fill-purple-600" /> Viral Social Games &amp; Quizzes
                        </div>

                        <h1 className="font-poppins text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                            WhatsApp Dare Games Link with Answers for Friends &amp; Crush
                        </h1>

                        <p className="mx-auto max-w-2xl font-inter text-sm sm:text-base text-slate-600 leading-relaxed">
                            Discover the ultimate collection of <strong>WhatsApp dare games links with answers</strong>! 
                            Choose from romantic crush dares, funny best-friend challenges, and number emoji dares, 
                            or create your personal custom dare link in 10 seconds.
                        </p>
                    </div>

                    {/* Interactive Client Hub Component */}
                    <WhatsappDareHubClient />

                    {/* Responsive Display Ad Unit */}
                    <AdSenseDisplay className="my-10" />

                    {/* Editorial Content Section */}
                    <article className="mt-14 space-y-10 rounded-3xl border border-slate-200 bg-white p-6 sm:p-10 shadow-sm font-inter text-slate-700 leading-relaxed">
                        {/* Section 1 */}
                        <section className="space-y-4">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <Sparkles className="text-purple-600" size={22} /> Popular WhatsApp Dare Games Categories (With Ready Answers)
                            </h2>
                            <p>
                                WhatsApp dare games are the modern successor to nostalgic 90s school notebook games. Rather than passing folded slips 
                                of paper across classrooms, friends and couples now share viral challenges, truth-or-dare questions, and status quizzes 
                                directly across WhatsApp, Instagram DMs, and Snapchat.
                            </p>
                            <p>
                                To make your conversations thrilling, our collection is curated into four high-engagement categories:
                            </p>
                            <ul className="list-disc list-inside space-y-2 pl-2">
                                <li><strong>Crush &amp; Romance Dares:</strong> Playful questions designed to test romantic chemistry, find out who someone likes, and trigger sweet voice-note confessions.</li>
                                <li><strong>Best Friend Loyalty Dares:</strong> Questions testing shared memories, inside jokes, and squad loyalty.</li>
                                <li><strong>Funny &amp; Embarrassing Truths:</strong> Dares asking for camera-roll screenshots, impromptu vocal recordings, and childhood confessions.</li>
                                <li><strong>Number Emoji Games (1 to 5):</strong> Classic status games where friends select a number and must fulfill the pre-written hidden rule.</li>
                            </ul>
                        </section>

                        {/* Section 2: How custom link works */}
                        <section className="space-y-4">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <Flame className="text-rose-600" size={22} /> How to Create Your Own Custom WhatsApp Dare Game Link
                            </h2>
                            <p>
                                Want to see who secretly tests their relationship destiny with you? You can generate your personal link in three easy steps:
                            </p>
                            <div className="grid gap-3 sm:grid-cols-3 mt-2">
                                <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
                                    <div className="font-poppins font-bold text-slate-900 text-sm mb-1">
                                        Step 1: Enter Name
                                    </div>
                                    <p className="text-xs text-slate-600">
                                        Enter your first name on our <Link href="/dare" className="font-semibold text-purple-600 underline">WhatsApp Dare page</Link> to generate your unique link.
                                    </p>
                                </div>
                                <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
                                    <div className="font-poppins font-bold text-slate-900 text-sm mb-1">
                                        Step 2: Share on Status
                                    </div>
                                    <p className="text-xs text-slate-600">
                                        Post your link to your WhatsApp Status or group chat with a caption like <em>&quot;Test your compatibility with me!&quot;</em>.
                                    </p>
                                </div>
                                <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4">
                                    <div className="font-poppins font-bold text-slate-900 text-sm mb-1">
                                        Step 3: Enjoy Reactions
                                    </div>
                                    <p className="text-xs text-slate-600">
                                        Friends enter their names and receive instant compatibility verdicts and witty roasts!
                                    </p>
                                </div>
                            </div>
                        </section>

                        {/* Section 3: Why Dares Go Viral */}
                        <section className="space-y-4">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
                                <Users className="text-indigo-600" size={22} /> Why WhatsApp Dare Games Go Viral on Status &amp; Stories
                            </h2>
                            <p>
                                Social psychologists note that dare games tap into three fundamental human triggers: <strong>curiosity</strong>, 
                                <strong> validation</strong>, and <strong>playful gossip</strong>. When a user posts a status dare:
                            </p>
                            <p>
                                1. It gives silent admirers a risk-free excuse to strike up a conversation in private messages.<br />
                                2. It breaks the ice without the vulnerability of a direct confession.<br />
                                3. The funny roast verdict at the end encourages the participant to forward the challenge to their own squad, 
                                creating an exponential viral loop.
                            </p>
                        </section>

                        {/* Section 4: FAQ */}
                        <section className="space-y-6 pt-4 border-t border-slate-100">
                            <h2 className="font-poppins text-xl sm:text-2xl font-bold text-slate-900">
                                Frequently Asked Questions (FAQ)
                            </h2>

                            <div className="space-y-4 text-sm">
                                <div className="rounded-xl border border-slate-200/80 p-4">
                                    <h3 className="font-poppins font-semibold text-slate-900 mb-1">
                                        How do WhatsApp dare game links work?
                                    </h3>
                                    <p className="text-slate-600">
                                        You generate a personal dare link with your name, share it to your WhatsApp Status, and friends tap it to play 
                                        and reveal their secret compatibility results.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-200/80 p-4">
                                    <h3 className="font-poppins font-semibold text-slate-900 mb-1">
                                        Can I use these WhatsApp dare questions for my crush?
                                    </h3>
                                    <p className="text-slate-600">
                                        Yes! The Crush &amp; Love dares category contains sweet, romantic prompts that make flirting fun and effortless.
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-200/80 p-4">
                                    <h3 className="font-poppins font-semibold text-slate-900 mb-1">
                                        What are 1-to-5 number dares with answers?
                                    </h3>
                                    <p className="text-slate-600">
                                        You ask someone to pick any number between 1 and 5. Once they choose, you reply with the pre-determined action 
                                        (e.g., number 1 = send a photo, number 2 = tell a secret).
                                    </p>
                                </div>

                                <div className="rounded-xl border border-slate-200/80 p-4">
                                    <h3 className="font-poppins font-semibold text-slate-900 mb-1">
                                        Is it completely free to create custom WhatsApp dare links?
                                    </h3>
                                    <p className="text-slate-600">
                                        Yes, our WhatsApp dare generator and question catalog are 100% free with no apps or signups needed.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </article>

                    {/* Related Tools Navigation */}
                    <div className="mt-12">
                        <RelatedToolsSection
                            title="Explore Related Social Games &amp; Love Calculators"
                            description="Keep the party going with our complete collection of viral WhatsApp quizzes, retro games, and couple utilities."
                            items={[
                                {
                                    title: "FLAMES WhatsApp Dare Link Generator",
                                    description: "Create your personal FLAMES dare link for WhatsApp status and challenge friends or crush to test their compatibility.",
                                    href: "/dare",
                                },
                                {
                                    title: "Love Calculator by Name (Percentage Score)",
                                    description: "Calculate real love percentage by name online with animated heart score, compatibility factors, and roast verdict.",
                                    href: "/love-calculator-by-name",
                                },
                                {
                                    title: "Couple Name Combiner & Ship Name Maker",
                                    description: "Combine two names to create cute couple nicknames, trending relationship ship names, wedding hashtags, and baby names.",
                                    href: "/couple-name-combiner",
                                },
                                {
                                    title: "Best Friend Test Questions for WhatsApp",
                                    description: "Challenge your best friends to see who knows your secrets, childhood stories, and favorites best.",
                                    href: "/best-friend-test-questions",
                                },
                            ]}
                        />
                    </div>
                </div>
            </main>
        </>
    );
}
