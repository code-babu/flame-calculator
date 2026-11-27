"use client";

import { useState } from "react";
import Link from "next/link";
import {
    MessageCircle,
    Copy,
    Check,
    Heart,
    Flame,
    Smile,
    Hash,
    ArrowRight,
    Users,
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
        question: "Write my name on your WhatsApp status with the caption 'Best person alive'.",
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

    const displayedDares =
        activeTab === "all"
            ? DARE_TEMPLATES
            : DARE_TEMPLATES.filter((d) => d.category === activeTab);

    const handleCopy = (d: DareQuestion) => {
        const text = `WhatsApp Dare Game:\n"${d.question}"\n\nDare Action/Answer:\n${d.answerOrAction}\n\nCreate your own dare link: https://www.flamecalculator.in/dare`;
        navigator.clipboard.writeText(text);
        setCopiedId(d.id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    const handleWhatsApp = (d: DareQuestion) => {
        const text = `WhatsApp Dare Challenge:\n"${d.question}"\n\nDare Rule:\n${d.answerOrAction}\n\nTest your FLAMES compatibility with me: https://www.flamecalculator.in/dare`;
        window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, "_blank");
    };

    return (
        <div className="w-full space-y-8">
            {/* Quick Generator Box */}
            <div className="velvet-surface rounded-2xl border border-rose-200/15 p-6 text-white shadow-sm sm:p-8">
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <div className="space-y-1.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-200/20 bg-[#340e21]/90 px-3 py-0.5 text-xs font-medium text-[#fda4af]">
                            <Flame size={13} strokeWidth={1.5} className="text-[#fb7185]" />
                            Interactive Challenge Tool
                        </span>
                        <h3 className="font-serif-display text-xl font-semibold sm:text-2xl">
                            Create Your Personal WhatsApp Dare Link
                        </h3>
                        <p className="max-w-xl text-xs text-rose-100/85 sm:text-sm">
                            Want to challenge your friends or secret crush directly on WhatsApp Status? Generate your custom link with instant reveal.
                        </p>
                    </div>

                    <div className="flex w-full shrink-0 flex-col gap-2 sm:w-auto sm:flex-row">
                        <input
                            type="text"
                            value={creatorName}
                            onChange={(e) => setCreatorName(e.target.value)}
                            placeholder="Enter your name"
                            className="rounded-xl border border-rose-200/25 bg-[#340e21]/90 px-4 py-2.5 text-sm text-white placeholder:text-rose-200/50 transition-colors duration-200 focus:border-[#fb7185] focus:outline-none focus:ring-2 focus:ring-[#fb7185]/20"
                        />
                        <Link
                            href={creatorName.trim() ? `/dare?to=${encodeURIComponent(creatorName.trim())}` : "/dare"}
                            className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#be185d] px-5 py-2.5 text-center text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#9f1239]"
                        >
                            Create Link
                            <ArrowRight size={15} strokeWidth={1.5} />
                        </Link>
                    </div>
                </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2 border-b border-[#fecdd3] pb-3.5">
                <button
                    type="button"
                    onClick={() => setActiveTab("all")}
                    className={`tabular-nums cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                        activeTab === "all"
                            ? "bg-[#260917] text-white"
                            : "border border-[#fecdd3] bg-white text-[#6d283d] hover:bg-[#fff1f2]"
                    }`}
                >
                    All Dares ({DARE_TEMPLATES.length})
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab("crush")}
                    className={`flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                        activeTab === "crush"
                            ? "bg-[#be185d] text-white"
                            : "border border-[#fecdd3] bg-white text-[#be185d] hover:bg-[#fff1f2]"
                    }`}
                >
                    <Heart size={14} strokeWidth={1.5} />
                    Crush &amp; Love Dares
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab("friends")}
                    className={`flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                        activeTab === "friends"
                            ? "bg-[#6d28d9] text-white"
                            : "border border-[#ddd6fe] bg-[#f5f3ff] text-[#6d28d9] hover:bg-[#ede9fe]"
                    }`}
                >
                    <Users size={14} strokeWidth={1.5} />
                    Best Friend Dares
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab("funny")}
                    className={`flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                        activeTab === "funny"
                            ? "bg-[#b45309] text-white"
                            : "border border-[#fde68a] bg-[#fffbeb] text-[#b45309] hover:bg-[#fef3c7]"
                    }`}
                >
                    <Smile size={14} strokeWidth={1.5} />
                    Funny &amp; Truth Dares
                </button>
                <button
                    type="button"
                    onClick={() => setActiveTab("numbers")}
                    className={`flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-colors duration-200 sm:text-sm ${
                        activeTab === "numbers"
                            ? "bg-[#1d4ed8] text-white"
                            : "border border-[#bfdbfe] bg-[#eff6ff] text-[#1d4ed8] hover:bg-[#dbeafe]"
                    }`}
                >
                    <Hash size={14} strokeWidth={1.5} />
                    1-to-5 Number Dares
                </button>
            </div>

            {/* Dares Grid */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {displayedDares.map((d) => {
                    const isCopied = copiedId === d.id;

                    return (
                        <div
                            key={d.id}
                            className="flex flex-col justify-between rounded-2xl border border-[#fecdd3] bg-white p-5 shadow-xs transition-colors duration-200 hover:border-[#fb7185]"
                        >
                            <div className="space-y-3">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="tabular-nums font-medium text-[#883d52]">
                                        Dare #{d.id}
                                    </span>
                                    <span className="rounded-full border border-[#fecdd3] bg-[#fff1f2] px-2.5 py-0.5 text-[11px] font-medium capitalize text-[#6d283d]">
                                        {d.category}
                                    </span>
                                </div>

                                <p className="text-sm font-semibold leading-snug text-[#260917]">
                                    &ldquo;{d.question}&rdquo;
                                </p>

                                <div className="rounded-xl border border-[#ffe4e6] bg-[#fff5f6]/70 p-3 text-xs text-[#6d283d]">
                                    <strong className="mb-0.5 block font-semibold text-[#260917]">
                                        Answer / Action:
                                    </strong>
                                    {d.answerOrAction}
                                </div>
                            </div>

                            <div className="mt-4 flex items-center justify-between border-t border-[#ffe4e6] pt-3">
                                <button
                                    type="button"
                                    onClick={() => handleCopy(d)}
                                    className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#be185d] transition-colors duration-200 hover:text-[#9f1239]"
                                >
                                    {isCopied ? (
                                        <Check size={14} strokeWidth={1.5} className="text-emerald-600" />
                                    ) : (
                                        <Copy size={14} strokeWidth={1.5} />
                                    )}
                                    {isCopied ? "Copied" : "Copy Dare"}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleWhatsApp(d)}
                                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition-colors duration-200 hover:bg-emerald-100"
                                >
                                    <MessageCircle size={14} strokeWidth={1.5} />
                                    Send
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
