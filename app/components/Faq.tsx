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
        q: "What is the FLAMES game and how does the calculator work?",
        a: "The FLAMES game is a legendary name compatibility test. It cancels matching letters between two names, counts the leftover total, and cycles through the 6-letter acronym F-L-A-M-E-S to determine whether a pair is destined for Friends, Love, Affection, Marriage, Enemies, or Soulmates.",
    },
    {
        q: "What is the full form of FLAMES?",
        a: "The full form of FLAMES stands for Friends (F), Love (L), Affection (A), Marriage (M), Enemies (E), and Soulmates (S). In the original 1990s school notebook paper version, S traditionally stood for Siblings.",
    },
    {
        q: "What is 'A' in FLAMES?",
        a: "'A' in FLAMES stands for Affection — representing gentle emotional safety, tender fondness, and mutual caring that goes beyond standard platonic friendship.",
    },
    {
        q: "Is the FLAMES game true and accurate?",
        a: "The FLAMES game is a deterministic mathematical game designed for entertainment, nostalgia, and curiosity. While it reliably produces the exact same outcome for the same two names, true relationship success depends on open communication, mutual respect, and shared values.",
    },
    {
        q: "How to play the FLAMES game on paper?",
        a: "Write both names side by side. Cross out all common letters in pairs. Count the remaining uncrossed letters (N). Write the word F-L-A-M-E-S, count up to N circularly, and strike out the letter where the count ends. Repeat until a single letter remains.",
    },
    {
        q: "Can the FLAMES calculator give a love percentage score?",
        a: "While traditional FLAMES outputs 6 qualitative relationship destinies, you can convert your result to standard percentage benchmarks: Soulmates (100%), Love (90%), Marriage (85%), Affection (75%), Friends (65%), and Enemies (35%).",
    },
    {
        q: "What were the 90s school games FLAMES, HOPE, and CAMEL?",
        a: "In 1990s school classrooms, FLAMES was part of a popular trio of paper games alongside HOPE (Hate, Order, Passion, Enemy) and CAMEL. FLAMES became the undisputed global favorite due to its 6-letter modular elimination formula.",
    },
    {
        q: "Why is 'E' in FLAMES sometimes called the 'hate calculator'?",
        a: "'E' stands for Enemies. In schoolyard banter, the outcome was playfully nicknamed the 'hate calculator' or rival test, though it often humorously hints at fiery tension and magnetic opposites.",
    },
    {
        q: "What does 'S' stand for in modern vs classic FLAMES?",
        a: "In modern online calculators, 'S' represents Soulmates (destined cosmic connection). In the classic retro paper game, 'S' stood for Siblings (also known as the sister calculator). Our tool allows you to toggle both modes!",
    },
    {
        q: "Is this FLAMES calculator 100% free and private?",
        a: "Yes, our FLAMES love calculator is 100% free with unlimited tests. Calculations run directly in your browser without requiring sign-ups, emails, or personal data logging.",
    },
    {
        q: "Is the FLAMES game similar to MASH?",
        a: "Yes! Both FLAMES and MASH (Mansion, Apartment, Shack, House) are iconic 1990s school paper games used to predict future romance and destiny. While MASH determines your future home, car, and spouse through elimination spirals, FLAMES uses letter cancellation math between two names to reveal compatibility.",
    },
];

export const Faq = () => {
    return (
        <section id="faq" className="bg-white py-20">
            <div className="mx-auto max-w-3xl px-5">
                <Reveal className="text-center">
                    <div className="inline-flex items-center gap-2">
                        <span className="inline-flex h-2 w-2 rounded-full bg-pink-500" />
                        <p className="font-inter text-xs font-semibold text-pink-600">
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