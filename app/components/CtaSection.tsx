"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FloatingHearts } from "@/components/FloatingHearts";

export const CtaSection = (): React.ReactElement => {
    const go = (): void => {
        document
            .querySelector("#calculator")
            ?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section className="px-5 py-20">
            <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 px-6 py-16 text-center shadow-2xl">
                <FloatingHearts />

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative z-10"
                >
                    <Heart
                        className="mx-auto mb-5 text-white"
                        size={40}
                        fill="white"
                    />

                    <h2 className="mx-auto max-w-2xl font-poppins text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                        Test Another Name Match Now
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl font-inter text-base leading-relaxed text-white/95 sm:text-lg">
                        Ready to check your crush, bestie, or favorite celebrity couple? Use our free <strong className="font-semibold text-white">love calculator flames</strong> tool for instant results, step-by-step math breakdowns, and custom shareable story cards.
                    </p>

                    <Button
                        data-testid="final-cta-btn"
                        onClick={go}
                        className="mt-8 h-12 sm:h-14 rounded-full bg-white px-8 sm:px-10 font-poppins text-base sm:text-lg font-semibold text-pink-600 shadow-lg transition-transform hover:scale-105"
                    >
                        Open Love Calculator FLAMES
                    </Button>
                </motion.div>
            </div>
        </section>
    );
};