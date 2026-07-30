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
        a: "A FLAMES calculator is a fun tool that predicts the relationship between two people using only their names. It reveals one of six outcomes: Friends, Love, Affection, Marriage, Enemies or Soulmates.",
    },
    {
        q: "How accurate is FLAMES?",
        a: "FLAMES is a light-hearted game made purely for entertainment. It isn't scientific and shouldn't guide real decisions — but it's a delightful, nostalgic way to get a playful prediction about any two names.",
    },
    {
        q: "How does the FLAMES game work?",
        a: "First, the common letters shared between both names are removed. The remaining letters are counted, and that number is used to eliminate letters from F-L-A-M-E-S one by one until a single letter is left as your result.",
    },
    {
        q: "Can I calculate using names?",
        a: "Absolutely. This is a flames calculator by name, so all it needs is your name and your partner's name. No emails, sign-ups or personal details are required.",
    },
    {
        q: "What does each FLAMES letter mean?",
        a: "F = Friends, L = Love, A = Affection, M = Marriage, E = Enemies and S = Soulmates. Each represents a different type of bond between two people.",
    },
    {
        q: "Is this calculator free?",
        a: "Yes, this love calculator flames tool is 100% free with unlimited calculations. Calculate as many name pairs as you like and share every result.",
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