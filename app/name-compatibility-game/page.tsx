import { RelatedToolsSection } from "@/components/RelatedToolsSection";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";

const pageTitle = "That 90s Name Game That Predicts Your Future (It's FLAMES & MASH)";
const pageDescription =
    "Trying to remember that 90s middle school paper game where you crossed out letters in two names to predict marriage? It was FLAMES! Here is how it worked.";

export const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
        keywords: [
        "what the game where you take a persons name and it determines your future with them",
        "what was it called in the 90s",
        "is there any other game",
        "90s paper love test with names",
        "name compatibility game on paper",
        "flames paper game",
        "flames childhood game",
        "flames 90s game",
        "flames hope camel",
        "mash paper game",
        "paper love calculator",
        "true love test on paper",
        "flames calculator",
        "retro love games",
    ],
    alternates: {
        canonical: "https://www.flamecalculator.in/name-compatibility-game",
        languages: {
            "en-US": "https://www.flamecalculator.in/name-compatibility-game",
            "en-IN": "https://www.flamecalculator.in/name-compatibility-game",
            "en-GB": "https://www.flamecalculator.in/name-compatibility-game",
            "x-default": "https://www.flamecalculator.in/name-compatibility-game",
        },
    },
    openGraph: {
        locale: "en_US",
        alternateLocale: ["en_IN", "en_GB"],
        title: pageTitle,
        description: pageDescription,
        url: "https://www.flamecalculator.in/name-compatibility-game",
        type: "article",
        siteName: "FLAMES Calculator",
        images: [{ url: "/media/name-compatibility-game/flames-calculator_1.webp", width: 800, height: 450, alt: pageTitle }],
    },
    twitter: {
        card: "summary_large_image",
        title: pageTitle,
        description: pageDescription,
        images: ["/media/name-compatibility-game/flames-calculator_1.webp"],
    },
};

const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Article",
            "headline": pageTitle,
            "description": pageDescription,
            "url": "https://www.flamecalculator.in/name-compatibility-game",
            "image": "https://www.flamecalculator.in/media/name-compatibility-game/flames-calculator_1.webp",
            "datePublished": "2026-08-01T00:00:00+00:00",
            "dateModified": "2026-11-22T00:00:00+00:00",
            "author": {
                "@type": "Organization",
                "name": "FLAMES Calculator Editorial Team",
                "url": "https://www.flamecalculator.in",
            },
            "publisher": {
                "@type": "Organization",
                "name": "FLAMES Calculator",
                "url": "https://www.flamecalculator.in",
            },
        },
        {
            "@type": "FAQPage",
            "mainEntity": [
                {
                    "@type": "Question",
                    "name": "What is the game where you take a person's name and it determines your future with them?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "The classic childhood game is called FLAMES (Friends, Lovers, Affection, Marriage, Enemies, Siblings), often played alongside M.A.S.H. in 90s school notebooks. Players write their name and crush's name, cross out common letters, count the remainder, and circularly eliminate letters to predict relationship destiny.",
                    },
                },
                {
                    "@type": "Question",
                    "name": "What was the 90s paper love test with names called?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "In the 1990s and 2000s, this nostalgic pencil-and-paper game was called FLAMES, The Name Game, or The Paper Love Test. In American classrooms, it was commonly played in spiral notebooks alongside M.A.S.H. (Mansion, Apartment, Shack, House).",
                    },
                },
                {
                    "@type": "Question",
                    "name": "Is there any other game like FLAMES to play on paper?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Yes! The most popular retro paper games played alongside FLAMES are M.A.S.H. (predicting spouse, car, job, and house), origami Fortune Teller / Cootie Catcher, HOPE, CAMEL, and the numerical LOVES percentage reduction method.",
                    },
                },
                {
                    "@type": "Question",
                    "name": "How do you play FLAMES on paper?",
                    "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Write both first names, strike out matching letter pairs, and count total leftover letters. Then write F-L-A-M-E-S and count circularly around the letters, eliminating the letter where your count lands until one final letter remains.",
                    },
                },
            ],
        },
    ],
};

export default function NameCompatibilityGamePage() {
    return (
        <main className="min-h-screen bg-[radial-gradient(circle_at_top,rgba(255,192,203,0.2),transparent_60%)] text-slate-800">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />

            <article className="mx-auto max-w-5xl px-6 py-16 sm:px-8 lg:px-10 lg:py-24">
                <Breadcrumbs items={[{ label: "Name Compatibility Game" }]} className="mb-8" />

                <header className="mb-12 rounded-4xl border border-pink-100 bg-white/80 p-8 shadow-[0_24px_80px_-36px_rgba(255,105,180,0.45)] backdrop-blur sm:p-10">
                    <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-pink-600">
                            Paper romance guide
                        </span>
                        <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
                            Nostalgic fun
                        </span>
                    </div>

                    <h1 className="mt-6 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        That 90s Name Game That Predicts Your Future: FLAMES &amp; MASH
                    </h1>
                    <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                        Remember sitting in class trying to calculate your future with a crush? Relive the classic 1990s notebook paper games that determined relationship destinies with pen, paper, and letter elimination.
                    </p>

                    {/* AI Overview & Nostalgia Recall Capsule */}
                    <div className="mt-8 rounded-3xl border-2 border-pink-400/40 bg-pink-50/70 p-6 sm:p-8 backdrop-blur">
                        <div className="text-xs font-bold uppercase tracking-wider text-pink-700 mb-2">
                            Memory Refresher &bull; 90s School Notebook Mystery Solved
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
                            What was that game where you take a person&apos;s name and it determines your future?
                        </h2>
                        <p className="text-base text-slate-700 leading-relaxed">
                            The game you are remembering from 90s and 2000s middle school notebooks is <strong>FLAMES</strong> (often played right next to <strong>M.A.S.H.</strong>). You wrote your name and your crush&apos;s name side by side, crossed out every matching letter in pairs, counted the leftover uncrossed letters, and counted through <strong>F-L-A-M-E-S</strong> (Friends, Lovers, Affection, Marriage, Enemies, Siblings) to reveal your ultimate destiny!
                        </p>
                    </div>
                </header>

                <div className="space-y-8 text-lg leading-8 text-slate-700">
                    <p>
                        Remember the days before smartphones, when a simple spiral notebook held your deepest romantic secrets? Whether you were in the back of math class, at the local park, or whispering late at night with friends, playing a name compatibility game on paper was the classic way to see if you and your latest crush were meant to be. These handwritten games brought suspense, laughs, and a little everyday magic.
                    </p>

                    <p>
                        Today, we are revisiting these charming offline activities. From striking out matching vowels to working out number-based destiny scores, this guide will walk you through the most loved paper-and-pen romance tests. Whether you want a trip down memory lane or a fun activity for date night, grab a pen and explore the timeless world of handwritten romance.
                    </p>

                    <Image
                        src="/media/name-compatibility-game/flames-calculator_1.webp"
                        alt="Two people smiling and writing names on a piece of notebook paper with a pen"
                        width={800}
                        height={450}
                        className="w-full rounded-3xl border border-slate-200 object-cover shadow-sm"
                    />

                    <section>
                        <h2 className="mt-8 text-2xl font-semibold text-slate-900">
                            The magic of offline romance
                        </h2>
                        <p>
                            In our fast-paced digital age, it is easy to download an app that uses hidden algorithms to tell you if you and your partner are a perfect match. However, there is a distinct, clear charm to the manual approach. When comparing a paper love calculator with mobile apps, the paper method wins every time for nostalgia, personal feel, and social fun. There is a deeply tactile joy in writing out names, crossing off letters, and counting down to a final, suspenseful answer.
                        </p>
                        <p>
                            Furthermore, these offline activities offer a great way to test romantic synergy without tech. They encourage eye contact, natural conversation, and shared laughter. You are not just staring at a glowing screen and waiting for a loading bar to hit 100%; you are helping create the result. That interactive feel makes these games ideal icebreakers for new couples, fun pastimes for long-time partners, or lively group games.
                        </p>
                    </section>

                    <section>
                        <h2 className="mt-8 text-2xl font-semibold text-slate-900">
                            The classic FLAMES game
                        </h2>
                        <p>
                            If there is one undisputed king of the name compatibility game, it is <Link href="/" className="font-semibold text-pink-600 underline">FLAMES</Link>. This beloved pastime has been a staple in middle schools and high schools across the globe for decades. But what exactly are the FLAMES game rules and meaning? Let us break down this classic, time-honored method.
                        </p>
                        <p>
                            FLAMES is a simple acronym, with each letter standing for a different type of relationship outcome:
                        </p>
                        <ul className="mt-4 list-disc space-y-2 pl-6">
                            <li><strong>F</strong> - Friends: You and your crush will have a strictly platonic relationship.</li>
                            <li><strong>L</strong> - Lovers: A deep, passionate romance is in your future.</li>
                            <li><strong>A</strong> - Affection: You have mutual fondness and emotional warmth.</li>
                            <li><strong>M</strong> - Marriage: The ultimate commitment—you are destined to tie the knot.</li>
                            <li><strong>E</strong> - Enemies: It is best to stay away from each other completely!</li>
                            <li><strong>S</strong> - Siblings / Soulmates: A familial bond in classic mode or cosmic match in modern mode.</li>
                        </ul>

                        <h3 className="mt-6 text-xl font-semibold text-slate-900">
                            How to play FLAMES
                        </h3>
                        <p>
                            To play, write down your first name and your crush&apos;s first name on a piece of paper. Cross out all the letters that your two names share. For example, if the relationship names are MARK and MARY, you would cross out the shared M, A, and R. Mark is left with K (1 letter), and Mary is left with Y (1 letter). Add the remaining uncrossed letters together (1 + 1 = 2).
                        </p>
                        <p>
                            Next, write out the word FLAMES. Start counting the letters in FLAMES up to your total number (2). In this case, F is 1, L is 2. Cross out the L. Keep counting the remaining letters (A is 1, M is 2), crossing out the 2nd letter each time, until you are left with only one letter. That final remaining letter tells you your relationship status.
                        </p>
                        <p>
                            For an in-depth tutorial with full worked examples, read our dedicated <Link href="/how-to-play-flames" className="font-medium text-pink-600 underline">How to Play FLAMES with Names</Link> tutorial.
                        </p>
                        <Image
                            src="/media/name-compatibility-game/flames-calculator_2.webp"
                            alt="A close up of a piece of paper showing the word FLAMES with letters crossed out"
                            width={800}
                            height={450}
                            className="mt-4 w-full rounded-3xl border border-slate-200 object-cover shadow-sm"
                        />
                    </section>

                    <section>
                        <h2 className="mt-8 text-2xl font-semibold text-slate-900">
                            The percentage love calculator
                        </h2>
                        <p>
                            While FLAMES gives you a broad relationship category, sometimes you just want a cold, hard metric to judge your romance. This is where the math approach comes in. If you have ever wondered how to calculate love percentage using names by hand, you are in for a treat. This math method acts as a very engaging DIY compatibility checker.
                        </p>
                        <ol className="mt-4 list-decimal space-y-4 pl-6">
                            <li>
                                <strong>Write the sentence:</strong> Write your first and last name, followed by the word LOVES, followed by your crush&apos;s first and last name. For example: JANE DOE LOVES JOHN SMITH.
                            </li>
                            <li>
                                <strong>Count the frequencies:</strong> Look at the first letter of the sentence (J). Count how many times the letter J appears in the whole sentence. In this case, it appears 2 times, so write the number 2 below the first letter. Cross out all the J&apos;s. Move to the next uncrossed letter (A), count its frequency, write the number down, and cross it out. Keep going until you have a string of numbers under your sentence.
                            </li>
                            <li>
                                <strong>Add the edges:</strong> Take the first number in your new row and the last number, and add them together. Write this new number on a new line. Then add the second number and the second-to-last number. Keep going inward toward the center until you have a shorter row of numbers. If you have a middle number left over, just drop it straight down to the new line.
                            </li>
                            <li>
                                <strong>Repeat and reduce:</strong> Repeat this addition process—adding the outside numbers inward—on your new row. Keep repeating this exact step, creating shorter and shorter rows, until you are finally left with a two-digit number.
                            </li>
                            <li>
                                <strong>The result:</strong> That final two-digit number is your official love percentage.
                            </li>
                        </ol>
                    </section>

                    <section>
                        <h2 className="mt-8 text-2xl font-semibold text-slate-900">
                            MASH: the ultimate fortune teller
                        </h2>
                        <p>
                            No full guide to paper games would be complete without mentioning MASH. While it goes beyond just analyzing names, it still relies on predicting relationship outcomes with pen and paper. It is a legendary staple among fun handwriting games for sleepovers, letting players imagine their whole adult lives in just a few minutes.
                        </p>
                        <ol className="mt-4 list-decimal space-y-3 pl-6">
                            <li><strong>The categories:</strong> Write M.A.S.H. (Mansion, Apartment, Shack, House) at the top of your page. Below it, create four clear categories: Partners, Number of Kids, Job, and Car.</li>
                            <li><strong>The options:</strong> Write four options for each category. For the Partners section, this is where you test your relationship names. You might write your current crush, a famous celebrity, a close friend, and someone completely random to keep things hilarious and wild.</li>
                            <li><strong>The magic number:</strong> The person whose fortune is being told closes their eyes while the game master draws a spiral on the paper. The person says Stop!, and the game master counts the rings in the spiral to get the magic number. Let us say the number is 5.</li>
                            <li><strong>The cut:</strong> Start counting through all the options on the page (including the four letters in M.A.S.H.), crossing off every 5th item. Continue going around the board in a circle, skipping items that are already crossed out, until only one option is left in each category.</li>
                        </ol>
                        <Image
                            src="/media/name-compatibility-game/flames-calculator_3.webp"
                            alt="A handwritten MASH game board with categories for partner, car, job, and housing"
                            width={800}
                            height={450}
                            className="mt-4 w-full rounded-3xl border border-slate-200 object-cover shadow-sm"
                        />
                    </section>

                    <section>
                        <h2 className="mt-8 text-2xl font-semibold text-slate-900">
                            Number and name analysis
                        </h2>
                        <p>
                            If you want something a bit more advanced than schoolyard games, you can dive into number-based name analysis for couples. This method borrows from old beliefs that numbers carry unique vibes, energy, and meaning. It acts as an intriguing, deeply personal compatibility test for those who enjoy a touch of mystique.
                        </p>
                        <p>
                            To start calculating soulmate connection using letters, you must assign a number to every letter in both of your names based on the standard Pyth chart:
                        </p>
                        <ul className="mt-4 list-disc space-y-2 pl-6">
                            <li><strong>1</strong> = A, J, S</li>
                            <li><strong>2</strong> = B, K, T</li>
                            <li><strong>3</strong> = C, L, U</li>
                            <li><strong>4</strong> = D, M, V</li>
                            <li><strong>5</strong> = E, N, W</li>
                            <li><strong>6</strong> = F, O, X</li>
                            <li><strong>7</strong> = G, P, Y</li>
                            <li><strong>8</strong> = H, Q, Z</li>
                            <li><strong>9</strong> = I, R</li>
                        </ul>
                        <p className="mt-4">
                            Convert all the letters in your full birth name to numbers and add them up. If the total is a double-digit number (like 24), add those digits together (2 + 4 = 6) until you reach a single root number between 1 and 9. Do the same math for your partner.
                        </p>
                    </section>

                    <section>
                        <h2 className="mt-8 text-2xl font-semibold text-slate-900">
                            Frequently Asked Questions About 90s Paper Love Games
                        </h2>
                        <div className="mt-6 space-y-5 rounded-3xl border border-slate-200 bg-white/70 p-6">
                            <div>
                                <p className="font-semibold text-slate-900">What is the game where you take a person&apos;s name and it determines your future with them?</p>
                                <p className="mt-2">The game is called <strong>FLAMES</strong> (Friends, Lovers, Affection, Marriage, Enemies, Siblings). It was the most viral pencil-and-paper relationship fortune teller of the 1990s and 2000s, played by crossing out shared letters in two names.</p>
                            </div>
                            <div>
                                <p className="font-semibold text-slate-900">What was that paper game called in the 90s?</p>
                                <p className="mt-2">Depending on where you grew up, students called it <strong>FLAMES</strong>, <em>The Paper Love Test</em>, <em>The Name Game</em>, or paired it with <strong>M.A.S.H.</strong> (Mansion, Apartment, Shack, House) during school lunch and study hall.</p>
                            </div>
                            <div>
                                <p className="font-semibold text-slate-900">Is there any other game like FLAMES to play on paper?</p>
                                <p className="mt-2">Yes! Other legendary 90s notebook games include <strong>M.A.S.H.</strong> (predicts partner, house, job, and car), origami <strong>Cootie Catchers</strong> (fortune tellers), <strong>HOPE</strong>, <strong>CAMEL</strong>, and the mathematical <em>&quot;LOVES&quot; letter-frequency percentage test</em>.</p>
                            </div>
                            <div>
                                <p className="font-semibold text-slate-900">How do you play FLAMES, and what do the letters mean?</p>
                                <p className="mt-2">Write both first names, cross out all shared letters, and count the total uncrossed letters left over. Write F-L-A-M-E-S and count circularly, crossing out the letter you land on until only one remains: <strong>F</strong> = Friends, <strong>L</strong> = Lovers, <strong>A</strong> = Affection, <strong>M</strong> = Marriage, <strong>E</strong> = Enemies, <strong>S</strong> = Siblings/Soulmates.</p>
                            </div>
                            <div>
                                <p className="font-semibold text-slate-900">Why try pen-and-paper romance games instead of a phone app?</p>
                                <p className="mt-2">Paper games feel more personal, social, and nostalgic. Writing names, crossing out letters, and counting together creates eye contact, suspense, and shared laughter without screens.</p>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-3xl border border-pink-100 bg-pink-50/60 p-6 sm:p-8">
                        <h2 className="text-2xl font-semibold text-slate-900">
                            Ready to try the modern version?
                        </h2>
                        <p className="mt-3">
                            If you want the instant digital version of the same playful idea, the FLAMES Calculator is available right on the home page. Enter two names, get your result, and share the fun in seconds.
                        </p>
                        <div className="mt-6 flex flex-wrap gap-3">
                            <Link
                                href="/"
                                className="rounded-full bg-linear-to-r from-pink-500 to-purple-500 px-5 py-3 font-medium text-white shadow-md transition-transform hover:-translate-y-0.5"
                            >
                                Calculate FLAMES Now
                            </Link>
                        </div>
                    </section>
                </div>
            </article>

            <RelatedToolsSection
                items={[
                    {
                        title: "FLAMES Full Form & Meanings",
                        description: "A comprehensive breakdown of each letter in FLAMES, including classic 90s vs modern rules.",
                        href: "/flames-full-form",
                    },
                    {
                        title: "How to Play FLAMES with Names",
                        description: "Step-by-step tutorial on calculating FLAMES on paper, cancelling matching letters, and circular elimination.",
                        href: "/how-to-play-flames",
                    },
                    {
                        title: "FLAMES vs MASH: 90s Paper Games",
                        description: "Compare classic 90s school paper games FLAMES and MASH with rules and destiny prediction differences.",
                        href: "/flames-vs-mash",
                    },
                    {
                        title: "FLAMES Calculator Master Guide",
                        description: "A comprehensive guide to understanding the FLAMES calculator, its origins, and mathematical methods.",
                        href: "/flames-calculator-guide",
                    },
                    {
                        title: "True Love Test on Paper",
                        description: "A step-by-step guide to the classic paper-based compatibility test and how it compares with the modern FLAMES experience.",
                        href: "/true-love-test-on-paper",
                    },
                    {
                        title: "Name Matching for Marriage",
                        description: "Discover the art of name matching for marriage compatibility and how it can enhance your romantic journey.",
                        href: "/name-matching-for-marriage",
                    },
                ]}
            />
        </main>
    );
}
