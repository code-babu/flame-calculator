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
        a: "The FLAMES game is a deterministic name compatibility test. It cancels matching letters between two names, counts the leftover total, and cycles through F-L-A-M-E-S to determine Friends, Love, Affection, Marriage, Enemies, or Soulmates.",
    },
    {
        q: "What is the full form of FLAMES?",
        a: "FLAMES stands for Friends (F), Love (L), Affection (A), Marriage (M), Enemies (E), and Soulmates (S). In the original 1990s school notebook paper version, S stood for Siblings.",
    },
    {
        q: "What is 'A' in FLAMES?",
        a: "'A' stands for Affection — representing emotional warmth, tender fondness, and mutual caring beyond casual friendship.",
    },
    {
        q: "Is the FLAMES game true and accurate?",
        a: "FLAMES is a deterministic mathematical game built for entertainment and nostalgia. While it produces the exact same outcome for the same two names, real relationships depend on communication and mutual respect.",
    },
    {
        q: "How do you play the FLAMES game on paper?",
        a: "Write both names side by side. Cross out all common letters in pairs. Count the remaining uncrossed letters (N). Write F-L-A-M-E-S, count up to N circularly, and strike out the letter where the count ends until one letter remains.",
    },
    {
        q: "Can the FLAMES calculator give a love percentage score?",
        a: "While traditional FLAMES outputs 6 qualitative outcomes, you can map results to standard benchmarks: Soulmates (100%), Love (90%), Marriage (85%), Affection (75%), Friends (65%), and Enemies (35%).",
    },
    {
        q: "What were the 90s school games FLAMES, HOPE, and CAMEL?",
        a: "In 1990s classrooms, FLAMES was part of a trio of paper games alongside HOPE (Hate, Order, Passion, Enemy) and CAMEL.",
    },
    {
        q: "Why is 'E' in FLAMES sometimes called the 'hate calculator'?",
        a: "'E' stands for Enemies. In schoolyard banter, that outcome was nicknamed the hate calculator or rival test.",
    },
    {
        q: "What does 'S' stand for in modern vs classic FLAMES?",
        a: "In modern online calculators, 'S' represents Soulmates. In the classic 90s paper game, 'S' stood for Siblings. The calculator lets you switch between both modes.",
    },
    {
        q: "Is this FLAMES calculator free and private?",
        a: "Yes. Calculations run directly in your browser with no sign-ups, emails, or personal data logging.",
    },
    {
        q: "Is the FLAMES game similar to MASH?",
        a: "Both FLAMES and MASH (Mansion, Apartment, Shack, House) are 1990s school paper elimination games. While MASH predicts home, job, and spouse via spiral counting, FLAMES cancels letters between two names.",
    },
];

export const Faq = () => {
    return (
        <section id="faq" className="border-t border-[#fecdd3] bg-[#fff5f6] py-20">
            <div className="mx-auto max-w-3xl px-6">
                <div>
                    <p className="inline-flex items-center gap-2 text-xs font-medium text-[#be185d]">
                        <span className="h-3 w-0.5 bg-[#be185d]" aria-hidden="true" />
                        Questions &amp; answers
                    </p>

                    <h2 className="mt-3 font-serif-display text-3xl font-medium tracking-[-0.02em] text-[#260917] sm:text-4xl">
                        Frequently asked questions
                    </h2>
                    <p className="mt-3 text-base text-[#6d283d]">
                        Everything you need to know about the FLAMES game and calculation rules.
                    </p>
                </div>

                <div className="mt-8 rounded-2xl border border-[#fecdd3] bg-white px-6 py-2">
                    <Accordion
                        type="single"
                        collapsible
                        className="w-full divide-y divide-[#ffe4e6]"
                        data-testid="faq-accordion"
                    >
                        {FAQS.map((f, i) => (
                            <AccordionItem
                                key={i}
                                value={`item-${i}`}
                                className="border-b border-[#ffe4e6] py-1 last:border-b-0"
                            >
                                <AccordionTrigger
                                    data-testid={`faq-trigger-${i}`}
                                    className="cursor-pointer py-4 text-left text-base font-medium text-[#260917] hover:text-[#be185d] hover:no-underline [&[data-state=open]]:text-[#be185d]"
                                >
                                    {f.q}
                                </AccordionTrigger>

                                <AccordionContent className="pb-5 text-sm leading-relaxed text-[#6d283d] sm:text-base">
                                    {f.a}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </div>
        </section>
    );
};
