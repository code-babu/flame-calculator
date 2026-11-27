"use client";

import { Button } from "@/components/ui/button";

export const CtaSection = (): React.ReactElement => {
    const go = (): void => {
        document
            .querySelector("#calculator")
            ?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="border-t border-[#fecdd3] bg-white px-6 py-20">
            <div className="velvet-surface mx-auto max-w-5xl rounded-2xl border border-rose-200/15 px-6 py-14 text-center sm:px-12">
                <h2 className="mx-auto max-w-2xl font-serif-display text-3xl font-medium tracking-[-0.02em] text-white sm:text-4xl">
                    Test another name match
                </h2>

                <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#fecdd3]/85">
                    Try your crush, best friend, or a famous couple with step-by-step paper elimination and exportable story cards.
                </p>

                <Button
                    data-testid="final-cta-btn"
                    onClick={go}
                    className="mt-8 h-11 cursor-pointer rounded-lg bg-[#be185d] px-6 text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-colors duration-150 hover:bg-[#9f1239]"
                >
                    Open FLAMES Calculator
                </Button>
            </div>
        </section>
    );
};
