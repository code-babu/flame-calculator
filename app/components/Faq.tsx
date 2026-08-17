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
        q: "What is a FLAMES calculator?",
        a: "A FLAMES calculator is a fun online tool that uses two names to create a playful result about friendship, love, affection, marriage, enemies, or soulmates. It is designed for entertainment, curiosity, and sharing with friends.",
    },
    {
        q: "What is the full form of FLAMES?",
        a: "The full form of FLAMES is Friends, Love, Affection, Marriage, Enemies, and Soulmates. In the classic 90s school version, S stood for Siblings instead of Soulmates. Each letter represents a different possible relationship outcome between two people.",
    },
    {
        q: "How accurate is FLAMES?",
        a: "FLAMES is not a scientific test of love compatibility or emotional connection. It is a lighthearted game that gives a memorable, creative result based on the letters in two names.",
    },
    {
        q: "How does the FLAMES game work?",
        a: "First, the common letters shared between both names are removed. The remaining letters are counted, and that number is used to eliminate letters from F-L-A-M-E-S one by one until only one letter remains.",
    },
    {
        q: "How to play FLAMES with names?",
        a: "Write down two names, cross out the letters that appear in both names one pair at a time, count the total remaining letters, then use that number to count through F-L-A-M-E-S in a circle, removing one letter each round until only one letter survives. That final letter is your FLAMES result.",
    },
    {
        q: "Can I calculate FLAMES between two names?",
        a: "Yes, you can calculate FLAMES between any two names using the calculator at the top of this page. Simply enter both names and the algorithm will instantly cancel common letters, count the remainder, and cycle through F-L-A-M-E-S to reveal your result.",
    },
    {
        q: "What does S mean in FLAMES?",
        a: "In modern versions of the FLAMES game, S stands for Soulmates — a cosmic, once-in-a-lifetime connection where two souls naturally belong together. In the original 1990s school version, S stood for Siblings, representing a familial, non-romantic bond.",
    },
    {
        q: "What does A mean in FLAMES?",
        a: "A stands for Affection in the FLAMES game. It represents a gentle, caring bond characterized by emotional warmth, tender fondness, and genuine closeness — more than friendship but expressed through care rather than intense romance.",
    },
    {
        q: "Can I calculate using names?",
        a: "Yes. This flames calculator by name only needs your name and your partner's name. There are no emails, sign-ups, or personal details required, so it is simple to use whenever you want a quick result.",
    },
    {
        q: "What does each FLAMES letter mean?",
        a: "F stands for Friends, L for Love, A for Affection, M for Marriage, E for Enemies, and S for Soulmates. Each letter offers a different way to interpret the relationship between two people.",
    },
    {
        q: "Does the FLAMES calculator give a percentage?",
        a: "The traditional FLAMES game gives one of six relationship outcomes (F, L, A, M, E, or S), not a percentage. However, our calculator also shows a step-by-step mathematical breakdown of how the result was determined, including the letter cancellation count.",
    },
    {
        q: "Is this calculator free?",
        a: "Yes, this love calculator flames experience is completely free. You can try as many name pairs as you want, compare different outcomes, and share the flames results with friends on social media.",
    },
];

export const Faq = () => {
    return (
        <section id="faq" className="bg-white py-24">
            <div className="mx-auto max-w-3xl px-5">
                <Reveal className="text-center">
                    <p className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
                        Questions
                    </p>

                    <h2 className="mt-4 font-poppins text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
                        Frequently asked questions
                    </h2>
                </Reveal>

                <Reveal delay={0.1} className="mt-12">
                    <Accordion
                        type="single"
                        collapsible
                        className="w-full"
                        data-testid="faq-accordion"
                    >
                        {FAQS.map((f, i) => (
                            <AccordionItem
                                key={i}
                                value={`item-${i}`}
                                className="border-b border-slate-200"
                            >
                                <AccordionTrigger
                                    data-testid={`faq-trigger-${i}`}
                                    className="py-6 font-poppins text-left text-lg font-medium text-slate-800 hover:no-underline hover:text-pink-600 [&[data-state=open]]:text-pink-600"
                                >
                                    {f.q}
                                </AccordionTrigger>

                                <AccordionContent className="pb-6 font-inter text-base leading-relaxed text-slate-600">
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