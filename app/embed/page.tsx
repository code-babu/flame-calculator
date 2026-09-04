import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Flame, ExternalLink } from "lucide-react";
import { Calculator } from "@/components/Calculator";

export const metadata: Metadata = {
    title: "FLAMES Calculator Embed Widget",
    description: "Embed the interactive FLAMES love calculator on your blog or website.",
    robots: {
        index: false,
        follow: true,
    },
};

export default function EmbedPage() {
    return (
        <div className="min-h-screen bg-slate-900/95 p-3 sm:p-5 flex flex-col justify-between text-slate-100">
            {/* Widget Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-tr from-pink-500 to-rose-500 shadow-xs">
                        <Flame className="h-4 w-4 fill-white text-white" />
                    </div>
                    <span className="font-poppins font-bold text-sm tracking-tight text-white">
                        FLAMES Calculator
                    </span>
                </div>
                <Link
                    href="https://www.flamecalculator.in"
                    target="_blank"
                    rel="noopener"
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-pink-400 hover:text-pink-300 transition"
                >
                    Full Version <ExternalLink size={12} />
                </Link>
            </div>

            {/* Calculator Main Body */}
            <div className="flex-1 flex flex-col justify-center">
                <Calculator />
            </div>

            {/* Footer Attribution Link for Link Equity */}
            <div className="mt-4 pt-3 border-t border-slate-800 text-center text-xs text-slate-400">
                Powered by{" "}
                <Link
                    href="https://www.flamecalculator.in"
                    target="_blank"
                    rel="noopener"
                    className="font-semibold text-pink-400 hover:underline inline-flex items-center gap-1"
                >
                    FLAMES Calculator Online <Sparkles size={11} />
                </Link>
            </div>
        </div>
    );
}
