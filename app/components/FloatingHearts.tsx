"use client";

import { motion } from "framer-motion";
import { Heart } from "lucide-react";

interface HeartConfig {
    left: string;
    top: string;
    size: number;
    dur: number;
    delay: number;
    color: string;
}

const HEARTS: HeartConfig[] = [
    {
        left: "8%",
        top: "18%",
        size: 26,
        dur: 7,
        delay: 0,
        color: "#ff8ec4",
    },
    {
        left: "22%",
        top: "62%",
        size: 18,
        dur: 9,
        delay: 1.2,
        color: "#c39bff",
    },
    {
        left: "40%",
        top: "12%",
        size: 20,
        dur: 8,
        delay: 0.6,
        color: "#ff5c72",
    },
    {
        left: "70%",
        top: "22%",
        size: 30,
        dur: 10,
        delay: 0.3,
        color: "#ff8ec4",
    },
    {
        left: "85%",
        top: "58%",
        size: 22,
        dur: 7.5,
        delay: 1.5,
        color: "#c39bff",
    },
    {
        left: "60%",
        top: "70%",
        size: 16,
        dur: 8.5,
        delay: 0.9,
        color: "#ff5c72",
    },
    {
        left: "50%",
        top: "40%",
        size: 14,
        dur: 11,
        delay: 2,
        color: "#ffb0d3",
    },
];

export const FloatingHearts = () => {
    return (
        <div
            className="pointer-events-none absolute inset-0 overflow-hidden"
            aria-hidden="true"
        >
            {HEARTS.map((h, i) => (
                <motion.div
                    key={i}
                    className="absolute"
                    style={{ left: h.left, top: h.top }}
                    animate={{
                        y: [0, -26, 0],
                        rotate: [0, 10, 0],
                        opacity: [0.35, 0.7, 0.35],
                    }}
                    transition={{
                        duration: h.dur,
                        delay: h.delay,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <Heart
                        size={h.size}
                        style={{ color: h.color }}
                        fill={h.color}
                    />
                </motion.div>
            ))}
        </div>
    );
};