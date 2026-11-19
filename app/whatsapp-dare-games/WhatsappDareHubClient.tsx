"use client";

import { useState } from "react";
import Link from "next/link";
import { 
    Sparkles, 
    MessageCircle, 
    Copy, 
    Check, 
    Heart, 
    Flame, 
    Smile, 
    Hash, 
    ArrowRight,
    Users
} from "lucide-react";

export interface DareQuestion {
    id: number;
    question: string;
    answerOrAction: string;
    category: "crush" | "friends" | "funny" | "numbers";
}

export const DARE_TEMPLATES: DareQuestion[] = [
    // Category 1: Crush & Romance
    {
        id: 1,
        question: "Who was the first person you had a crush on?",
        answerOrAction: "Must reply with the exact first name within 60 seconds!",
        category: "crush",
    },
    {
        id: 2,
        question: "What is one thing you secretly love about me?",
        answerOrAction: "No skipping! Tell me honestly in one sentence.",
        category: "crush",
    },
    {
        id: 3,
        question: "Rate our compatibility out of 10 and explain why.",
        answerOrAction: "Send a voice note giving your honest rating.",
        category: "crush",
    },
    {
        id: 4,
        question: "If we were stuck in an elevator for 2 hours, what would you say to me?",
        answerOrAction: "Confess your real reaction!",
        category: "crush",
    },
    {
        id: 5,
        question: "Put my picture as your WhatsApp DP for 2 hours without telling anyone why.",
        answerOrAction: "Screenshot and send proof as reply!",
        category: "crush",
    },

    // Category 2: Best Friends
    {
        id: 6,
        question: "What is the most embarrassing memory we have together?",
        answerOrAction: "Share the full story or send an embarrassing selfie!",
        category: "friends",
    },
    {
        id: 7,
        question: "If I got arrested, what crime would you assume I committed?",
        answerOrAction: "Answer with a funny voice note.",
        category: "friends",
    },
    {
        id: 8,
        question: "Write my name on your WhatsApp status with the caption 'Best person alive ❤️'.",
        answerOrAction: "Keep it for at least 1 hour and send screenshot.",
        category: "friends",
    },
    {
        id: 9,
        question: "Who in our squad do you secretly trust the most?",
        answerOrAction: "Must name one person without hesitating.",
        category: "friends",
    },

    // Category 3: Funny & Embarrassing Truth
    {
        id: 10,
        question: "Send me the 5th screenshot currently saved in your camera roll.",
        answerOrAction: "No deleting or skipping allowed!",
        category: "funny",
    },
    {
        id: 11,
        question: "Send a voice note singing the chorus of your favorite song loudly.",
        answerOrAction: "Must be at least 15 seconds long!",
        category: "funny",
    },
    {
        id: 12,
        question: "What is a lie you told me that I completely believed?",
        answerOrAction: "Confess the truth right now.",
        category: "funny",
    },
    {
        id: 13,
        question: "Text your parents 'I have a huge secret to tell you' and screenshot their reply.",
        answerOrAction: "Ultimate bravery dare!",
        category: "funny",
    },

    // Category 4: Numbers (1-5 Dare with hidden answers)
    {
        id: 14,
        question: "Choose a number from 1 to 5: (Answer 1: Send your cutest photo)",
        answerOrAction: "Number 1 = Send your cutest photo right now!",
        category: "numbers",
    },
    {
        id: 15,
        question: "Choose a number from 1 to 5: (Answer 2: Tell me your biggest secret)",
        answerOrAction: "Number 2 = Confess your biggest secret to me.",
        category: "numbers",
    },
    {
        id: 16,
        question: "Choose a number from 1 to 5: (Answer 3: Buy me my favorite chocolate)",
        answerOrAction: "Number 3 = You owe me chocolate on our next hangout!",
        category: "numbers",
    },
    {
        id: 17,
        question: "Choose a number from 1 to 5: (Answer 4: Send me a voice note saying 'You are my favorite')",
        answerOrAction: "Number 4 = Voice note confession required!",
        category: "numbers",
    },
    {
        id: 18,
        question: "Choose a number from 1 to 5: (Answer 5: Call me and say nothing for 30 seconds)",
        answerOrAction: "Number 5 = Awkward silent call challenge!",
        category: "numbers",
    },
];

export function WhatsappDareHubClient() {
    const [activeTab, setActiveTab] = useState<"all" | "crush" | "friends" | "funny" | "numbers">("all");
    const [copiedId, setCopiedId] = useState<number | null>(null);
    const [creatorName, setCreatorName] = useState("");

    const displayedDares = activeTab === "all" 
        ? DARE_TEMPLATES 
        : DARE_TEMPLATES.filter((d) => d.category === activeTab);

    const handleCopy = (d: DareQuestion) => {
        const text = `🔥 WhatsApp Dare Game:\n"${d.question}"\n\nDare Action/Answer:\n${d.answerOrAction}\n\n👉 Create your own dare link: https://www.flamecalculator.in/dare`;
        navigator.clipboard.writeText(text);
        setCopiedId(d.id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const handleWhatsApp = (d: DareQuestion) => {
        const text = `🔥 WhatsApp Dare Challenge:\n"${d.question}"\n\nDare Rule:\n${d.answerOrAction}\n\n👉 Test your FLAMES compatibility with me: https://www.flamecalculator.in/dare`;
        window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
    };

    return (
        <div className="w-full space-y-8">
            {/* Quick Generator Box */}
            <div className="rounded-3xl border border-purple-200 bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 p-6 sm:p-8 text-white shadow-xl">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-500/20 border border-pink-400/30 px-3 py-0.5 text-xs font-semibold text-pink-300">
                            <Flame size={13} className="text-pink-400 fill-pink-400" /> Interactive Viral Tool
                        </span>
                        <h3 className="font-poppins text-xl sm:text-2xl font-bold">
                            Create Your Personal WhatsApp Dare Link
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
                            Want to challenge your friends or secret crush directly on WhatsApp Status? Generate your custom link with automatic secret reveal!
                        </p>
                    </div>

                    <div className="w-full sm:w-auto flex flex-col sm:flex-row gap-2 shrink-0">
                        <input
                            type="text"
                            value={creatorName}
                            onChange={(e) => setCreatorName(e.target.value)}
                            placeholder="Enter your name"
                            className="rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-pink-500"
                        />
                        <Link
                            href={creatorName.trim() ? `/dare?to=${encodeURIComponent(creatorName.trim())}` : "/dare"}
                            className="rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 px-5 py-2.5 text-sm font-semibold text-white text-center hover:from-pink-600 hover:to-rose-600 shadow-md transition-all flex items-center justify-center gap-1.5"
                        >
                            Create Link <ArrowRight size={15} />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
                <button
                    onClick={() => setActiveTab("all")}
                    className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        activeTab === "all"
                            ? "bg-slate-900 text-white shadow-sm"
                            : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                    }`}
                >
                    All Dares ({DARE_TEMPLATES.length})
                </button>
                <button
                    onClick={() => setActiveTab("crush")}
                    className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                        activeTab === "crush"
                            ? "bg-rose-600 text-white shadow-sm"
                            : "bg-rose-50 text-rose-700 hover:bg-rose-100"
                    }`}
                >
                    <Heart size={14} /> Crush &amp; Love Dares
                </button>
                <button
                    onClick={() => setActiveTab("friends")}
                    className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                        activeTab === "friends"
                            ? "bg-purple-600 text-white shadow-sm"
                            : "bg-purple-50 text-purple-700 hover:bg-purple-100"
                    }`}
                >
                    <Users size={14} /> Best Friend Dares
                </button>
                <button
                    onClick={() => setActiveTab("funny")}
                    className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                        activeTab === "funny"
                            ? "bg-amber-600 text-white shadow-sm"
                            : "bg-amber-50 text-amber-700 hover:bg-amber-100"
                    }`}
                >
                    <Smile size={14} /> Funny &amp; Truth Dares
                </button>
                <button
                    onClick={() => setActiveTab("numbers")}
                    className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                        activeTab === "numbers"
                            ? "bg-emerald-600 text-white shadow-sm"
                            : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                    }`}
                >
                    <Hash size={14} /> 1-to-5 Number Dares
                </button>
            </div>

            {/* Dares Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {displayedDares.map((d) => {
                    const isCopied = copiedId === d.id;

                    return (
                        <div
                            key={d.id}
                            className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:border-purple-300 hover:shadow-md transition-all"
                        >
                            <div className="space-y-3">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px]">
                                        Dare #{d.id}
                                    </span>
                                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600 capitalize">
                                        {d.category}
                                    </span>
                                </div>

                                <p className="font-poppins font-semibold text-slate-900 text-sm leading-snug">
                                    &ldquo;{d.question}&rdquo;
                                </p>

                                <div className="rounded-xl bg-slate-50 border border-slate-100 p-2.5 text-xs text-slate-600">
                                    <strong className="text-slate-800 block text-[11px] uppercase tracking-wider mb-0.5">Answer / Action:</strong>
                                    {d.answerOrAction}
                                </div>
                            </div>

                            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                                <button
                                    onClick={() => handleCopy(d)}
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-purple-600 hover:text-purple-700 cursor-pointer"
                                >
                                    {isCopied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                                    {isCopied ? "Copied!" : "Copy Dare"}
                                </button>
                                <button
                                    onClick={() => handleWhatsApp(d)}
                                    className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 text-emerald-700 px-3 py-1.5 text-xs font-semibold hover:bg-emerald-100 transition-colors cursor-pointer"
                                >
                                    <MessageCircle size={14} /> Send
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
