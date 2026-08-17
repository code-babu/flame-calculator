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
        <section className="px-5 py-24">
            <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-pink-500 via-rose-500 to-purple-600 px-6 py-20 text-center shadow-2xl">
                <FloatingHearts />

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="relative z-10"
                >
                    <Heart
                        className="mx-auto mb-6 text-white"
                        size={44}
                        fill="white"
                    />

                    <h2 className="mx-auto max-w-2xl font-poppins text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                        Try another calculation!
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl font-inter text-base leading-relaxed text-white/90 sm:text-lg">
                        Check a crush, a bestie, or a celebrity couple. The flame
                        calculator is free and ready whenever you are, whether you want
                        a quick laugh, a playful comparison, or a fun way to explore
                        love compatibility with a shared story.
                    </p>

                    <p className="mx-auto mt-4 max-w-2xl font-inter text-sm leading-relaxed text-white/80 sm:text-base">
                        Each result is easy to understand, simple to share, and built to
                        spark conversation about friendship, affection, marriage, and
                        emotional connection in a lighthearted way.
                    </p>

                    <Button
                        data-testid="final-cta-btn"
                        onClick={go}
                        className="mt-8 h-14 rounded-full bg-white px-10 font-poppins text-lg font-semibold text-pink-600 shadow-lg transition-transform hover:scale-105"
                    >
                        Calculate Now
                    </Button>
                </motion.div>
            </div>
        </section>
    );
};