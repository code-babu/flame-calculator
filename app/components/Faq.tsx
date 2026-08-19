import { Reveal } from "@/components/Reveal";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

interface FAQItem {
    q: string;
    a: string;
}

const FAQS: FAQItem[] = [
    {
        q: "What is a love calculator FLAMES game?",
        a: "A love calculator FLAMES game is an interactive compatibility test that takes two names, removes matching letters, and counts down through the acronym F-L-A-M-E-S to reveal one of 6 relationship outcomes: Friends, Love, Affection, Marriage, Enemies, or Soulmates.",
    },
    {
        q: "What is the full form of FLAMES in love calculator?",
        a: "The full form of FLAMES stands for Friends (F), Love (L), Affection (A), Marriage (M), Enemies (E), and Soulmates (S). In the classic 1990s school notebook edition, S stood for Siblings.",
    },
    {
        q: "How accurate is the love calculator FLAMES?",
        a: "The FLAMES love calculator is designed for fun, curiosity, and nostalgic entertainment. It uses a consistent mathematical letter-elimination formula rather than arbitrary random numbers, ensuring that the same two names always produce the exact same destiny result.",
    },
    {
        q: "How does the love calculator FLAMES algorithm work?",
        a: "First, all common letters shared between both names are crossed out in pairs. Second, the total count of remaining letters is calculated. Finally, that number is used to circularly count through F-L-A-M-E-S, eliminating one letter per round until only one destiny letter remains.",
    },
    {
        q: "How to play love calculator FLAMES with names?",
        a: "Simply enter your name and your crush's or partner's name in the calculator above. The tool automatically removes shared letters, counts the remainder, and walks you through the step-by-step circular elimination to display your result.",
    },
    {
        q: "What does 'S' stand for in modern love calculator FLAMES?",
        a: "In modern online versions, 'S' stands for Soulmates — representing a profound cosmic connection. In the original 1990s retro classroom game, 'S' stood for Siblings. You can switch between Classic and Modern modes on our calculator.",
    },
    {
        q: "What does 'A' mean in the FLAMES test?",
        a: "'A' stands for Affection — a tender, caring emotional bond characterized by warmth, mutual respect, and gentle fondness that goes beyond standard friendship.",
    },
    {
        q: "Does the love calculator FLAMES provide a percentage score?",
        a: "The traditional FLAMES game reveals one of 6 qualitative relationship destinies rather than a simple 0-100% percentage. However, our interactive calculator shows the exact letter counts, matching pairs, and step-by-step breakdown for maximum transparency.",
    },
    {
        q: "Is this love calculator FLAMES 100% free and private?",
        a: "Yes, this love calculator flames tool is 100% free with unlimited tests. It requires zero sign-ups, no email addresses, and no personal data storage — your calculations stay private in your browser.",
    },
    {
        q: "Can I share my love calculator FLAMES result with friends?",
        a: "Yes! Once your calculation is complete, click 'Share Result' to generate a downloadable story card or copy a shareable link for WhatsApp, Instagram, TikTok, and Snapchat.",
    },
];

export const Faq = () => {
    return (
        <section id="faq" className="bg-white py-20">
            <div className="mx-auto max-w-3xl px-5">
                <Reveal className="text-center">
                    <div className="inline-flex items-center gap-2">
                        <span className="inline-flex h-2 w-2 rounded-full bg-pink-500" />
                        <p className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                            Got Questions?
                        </p>
                    </div>

                    <h2 className="mt-3 font-poppins text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                        Frequently Asked Questions
                    </h2>
                    <p className="mt-3 font-inter text-base text-slate-600">
                        Everything you need to know about the love calculator flames game and calculation rules.
                    </p>
                </Reveal>

                <Reveal delay={0.1} className="mt-10">
                    <Accordion
                        type="single"
                        collapsible
                        className="w-full divide-y divide-slate-100"
                        data-testid="faq-accordion"
                    >
                        {FAQS.map((f, i) => (
                            <AccordionItem
                                key={i}
                                value={`item-${i}`}
                                className="border-b border-slate-100 py-1"
                            >
                                <AccordionTrigger
                                    data-testid={`faq-trigger-${i}`}
                                    className="py-4 font-poppins text-left text-base sm:text-lg font-medium text-slate-800 hover:no-underline hover:text-pink-600 [&[data-state=open]]:text-pink-600"
                                >
                                    {f.q}
                                </AccordionTrigger>

                                <AccordionContent className="pb-5 font-inter text-sm sm:text-base leading-relaxed text-slate-600">
                                    {f.a}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </Reveal>
            </div>
        </section>
    );
};