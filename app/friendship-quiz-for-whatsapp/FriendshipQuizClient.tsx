"use client";

import { useState } from "react";
import Link from "next/link";
import {
    Share2,
    Copy,
    Check,
    RotateCcw,
    Sparkles,
    CheckCircle2,
    XCircle,
    User,
    Heart,
    MessageCircle,
} from "lucide-react";
import { soundManager } from "@/lib/audio";
import { toast } from "sonner";

interface FriendshipQuizClientProps {
    initialBy?: string;
    initialA?: string;
}

const QUESTIONS = [
    {
        titleCreator: "What is YOUR go-to comfort food / craving?",
        titleFriend: (name: string) => `What is ${name}'s go-to comfort food?`,
        options: [
            "Biryani (Anytime, anywhere)",
            "Pizza, Burgers & Fries",
            "Street Food (Chaat, Momos, Golgappe)",
            "Maggi & Homemade Food",
        ],
    },
    {
        titleCreator: "What is YOUR typical weekend mood?",
        titleFriend: (name: string) => `What is ${name}'s typical weekend mood?`,
        options: [
            "Sleep till noon & binge movies/shows",
            "Hanging out at cafes with friends",
            "Spontaneous road trips & drives",
            "Scrolling Reels & gaming all day",
        ],
    },
    {
        titleCreator: "What is YOUR biggest bad habit or quirk?",
        titleFriend: (name: string) => `What is ${name}'s biggest bad habit?`,
        options: [
            "Leaving texts on seen & replying late",
            "Overthinking every tiny detail at 2 AM",
            "Impulsive shopping & ordering food",
            "Being chronically late for every plan",
        ],
    },
    {
        titleCreator: "What is YOUR dream vacation destination?",
        titleFriend: (name: string) => `What is ${name}'s dream vacation?`,
        options: [
            "Mountains (Manali, Ladakh, Alps)",
            "Beach & Sunsets (Goa, Maldives)",
            "Exploring Europe or historic cities",
            "Quiet luxury staycation / forest cabin",
        ],
    },
    {
        titleCreator: "What do YOU do when you are genuinely super angry?",
        titleFriend: (name: string) => `What does ${name} do when they are super angry?`,
        options: [
            "Go completely silent and ignore everyone",
            "Vent and rant to my best friend for hours",
            "Eat comfort food and sleep it off",
            "Put on headphones, loud music & isolate",
        ],
    },
    {
        titleCreator: "What is YOUR unofficial secret superpower?",
        titleFriend: (name: string) => `What is ${name}'s secret superpower?`,
        options: [
            "Spotting fake people in under 2 minutes",
            "Making anyone laugh even in bad situations",
            "Giving elite relationship advice while single",
            "The ability to fall asleep anywhere, anytime",
        ],
    },
];

export function FriendshipQuizClient({ initialBy = "", initialA = "" }: FriendshipQuizClientProps) {
    const isValidQuiz =
        Boolean(initialBy) &&
        Boolean(initialA) &&
        initialA.length === QUESTIONS.length &&
        /^[0-3]+$/.test(initialA);

    const [mode, setMode] = useState<"create" | "answer">(isValidQuiz ? "answer" : "create");

    // CREATOR STATE
    const [creatorName, setCreatorName] = useState<string>("");
    const [creatorStep, setCreatorStep] = useState<"name" | "questions" | "ready">("name");
    const [creatorCurrentQ, setCreatorCurrentQ] = useState<number>(0);
    const [creatorAnswers, setCreatorAnswers] = useState<number[]>([]);
    const [generatedLink, setGeneratedLink] = useState<string>("");

    // ANSWERER / FRIEND STATE
    const [targetName] = useState<string>(initialBy);
    const [targetAnswers] = useState<number[]>(
        isValidQuiz ? initialA.split("").map(Number) : []
    );
    const [answererName, setAnswererName] = useState<string>("");
    const [answererStep, setAnswererStep] = useState<"name" | "quiz" | "result">("name");
    const [answererCurrentQ, setAnswererCurrentQ] = useState<number>(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [correctCount, setCorrectCount] = useState<number>(0);

    const [copied, setCopied] = useState<boolean>(false);

    // CREATOR HANDLERS
    const handleStartCreatorQuiz = (e: React.FormEvent) => {
        e.preventDefault();
        if (!creatorName.trim()) return;
        if (soundManager.isEnabled()) soundManager.playPop();
        setCreatorStep("questions");
        setCreatorCurrentQ(0);
        setCreatorAnswers([]);
    };

    const handleCreatorPickOption = (optIdx: number) => {
        if (soundManager.isEnabled()) soundManager.playPenScratch();
        const next = [...creatorAnswers, optIdx];
        setCreatorAnswers(next);

        if (creatorCurrentQ < QUESTIONS.length - 1) {
            setCreatorCurrentQ((prev) => prev + 1);
        } else {
            const baseUrl =
                typeof window !== "undefined" ? window.location.origin : "https://www.flamecalculator.in";
            const encodedAnswers = next.join("");
            const link = `${baseUrl}/friendship-quiz-for-whatsapp?by=${encodeURIComponent(
                creatorName.trim()
            )}&a=${encodedAnswers}`;

            setGeneratedLink(link);
            setCreatorStep("ready");

            if (soundManager.isEnabled()) soundManager.playCelebration();
            void import("canvas-confetti").then(({ default: confetti }) => {
                confetti({
                    particleCount: 80,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: ["#be185d", "#fb7185", "#fbbf24", "#fda4af"],
                });
            });
        }
    };

    // ANSWERER HANDLERS
    const handleStartAnswerQuiz = (e: React.FormEvent) => {
        e.preventDefault();
        if (!answererName.trim()) return;
        if (soundManager.isEnabled()) soundManager.playPop();
        setAnswererStep("quiz");
        setAnswererCurrentQ(0);
        setCorrectCount(0);
        setSelectedOption(null);
    };

    const handleAnswererPickOption = (chosenIdx: number) => {
        if (selectedOption !== null) return;
        setSelectedOption(chosenIdx);

        const correctIdx = targetAnswers[answererCurrentQ];
        const isCorrect = chosenIdx === correctIdx;

        if (isCorrect) {
            setCorrectCount((prev) => prev + 1);
            if (soundManager.isEnabled()) soundManager.playRomanticChime();
        } else {
            if (soundManager.isEnabled()) soundManager.playPenScratch();
        }

        setTimeout(() => {
            if (answererCurrentQ < QUESTIONS.length - 1) {
                setAnswererCurrentQ((prev) => prev + 1);
                setSelectedOption(null);
            } else {
                setAnswererStep("result");
                setSelectedOption(null);

                if (soundManager.isEnabled()) soundManager.playCelebration();
                void import("canvas-confetti").then(({ default: confetti }) => {
                    confetti({
                        particleCount: 80,
                        spread: 75,
                        origin: { y: 0.6 },
                        colors: ["#be185d", "#fb7185", "#fbbf24", "#fda4af"],
                    });
                });
            }
        }, 800);
    };

    const handleCopy = async (textToCopy: string) => {
        try {
            await navigator.clipboard.writeText(textToCopy);
            setCopied(true);
            toast.success("Link copied to clipboard.");
            setTimeout(() => setCopied(false), 2500);
        } catch {
            toast.error("Could not copy link.");
        }
    };

    const whatsappCreatorShareText = generatedLink
        ? `Dare for all my friends! How well do you actually know ${creatorName}? Take my 6-question Friendship Quiz and prove it: ${generatedLink}`
        : "";

    const finalPercent = Math.round((correctCount / QUESTIONS.length) * 100);

    const getScoreTier = (score: number) => {
        if (score >= 5) {
            return {
                title: "Soul Twins",
                badge: "Top-Tier BFF",
                color: "border-emerald-300/30 bg-emerald-500/20 text-emerald-200",
                desc: `You know ${targetName} inside out! You two share one wavelength.`,
            };
        }
        if (score >= 3) {
            return {
                title: "Ride-or-Die Besties",
                badge: "Solid Bond",
                color: "border-rose-200/25 bg-[#4c1630] text-[#fda4af]",
                desc: `Great score! You know ${targetName} very well, with just a few surprise secrets.`,
            };
        }
        return {
            title: "Friends in Training",
            badge: "Time to Catch Up",
            color: "border-amber-300/30 bg-amber-500/20 text-amber-200",
            desc: `${targetName} surprised you on a few questions! Time to meet up and catch up.`,
        };
    };

    const scoreTier = getScoreTier(correctCount);

    const whatsappReplyText = `Hey ${targetName}! I just took your Friendship Quiz and scored ${correctCount}/${QUESTIONS.length} (${finalPercent}%)! We got ${scoreTier.title}! Check my score: https://www.flamecalculator.in/friendship-quiz-for-whatsapp?by=${encodeURIComponent(
        targetName
    )}&a=${initialA}`;

    return (
        <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 shadow-sm sm:p-8">
            {/* Top Switcher */}
            {isValidQuiz && (
                <div className="mb-6 flex justify-center">
                    <div className="inline-flex rounded-full border border-[#fecdd3] bg-[#ffe4e6]/70 p-1">
                        <button
                            type="button"
                            onClick={() => setMode("answer")}
                            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                                mode === "answer"
                                    ? "bg-[#be185d] text-white shadow-xs"
                                    : "text-[#6d283d] hover:text-[#260917]"
                            }`}
                        >
                            Answer {targetName}&apos;s Quiz
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setMode("create");
                                setCreatorStep("name");
                            }}
                            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                                mode === "create"
                                    ? "bg-[#be185d] text-white shadow-xs"
                                    : "text-[#6d283d] hover:text-[#260917]"
                            }`}
                        >
                            Create Your Own Quiz
                        </button>
                    </div>
                </div>
            )}

            {/* MODE A: ANSWERING FRIEND'S QUIZ */}
            {mode === "answer" && isValidQuiz && (
                <div>
                    {answererStep === "name" && (
                        <div>
                            <div className="text-center">
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#fecdd3] bg-[#fff1f2] px-3 py-1 text-xs font-medium text-[#9f1239]">
                                    <Sparkles size={13} strokeWidth={1.5} className="text-[#be185d]" />
                                    WhatsApp Friendship Challenge
                                </span>
                                <h2 className="font-serif-display mt-3 text-2xl font-semibold text-[#260917] sm:text-3xl">
                                    How well do you know <span className="text-[#be185d]">{targetName}</span>?
                                </h2>
                                <p className="mt-2 text-sm text-[#6d283d]">
                                    {targetName} answered 6 personal questions. Enter your name and see how many you can get right.
                                </p>
                            </div>

                            <form onSubmit={handleStartAnswerQuiz} className="mx-auto mt-6 max-w-md space-y-4">
                                <div>
                                    <label className="mb-1.5 block text-xs font-medium text-[#6d283d]">
                                        Your Name
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={answererName}
                                            onChange={(e) => setAnswererName(e.target.value)}
                                            placeholder="Enter your name (e.g. Priya, Rahul)..."
                                            maxLength={30}
                                            required
                                            className="w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-4 py-3 text-sm text-[#260917] placeholder-[#883d52]/50 transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                                        />
                                        <User
                                            size={16}
                                            strokeWidth={1.5}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#883d52]"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={!answererName.trim()}
                                    className="w-full cursor-pointer rounded-xl bg-[#be185d] py-3.5 text-sm font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#9f1239] disabled:cursor-not-allowed disabled:opacity-55"
                                >
                                    Start {targetName}&apos;s Quiz
                                </button>
                            </form>
                        </div>
                    )}

                    {answererStep === "quiz" && (
                        <div>
                            <div className="mb-4 flex items-center justify-between text-xs font-medium text-[#883d52]">
                                <span>
                                    Player: <strong className="font-semibold text-[#be185d]">{answererName}</strong>
                                </span>
                                <span className="tabular-nums">
                                    Question {answererCurrentQ + 1} of {QUESTIONS.length}
                                </span>
                            </div>
                            <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-[#ffe4e6]">
                                <div
                                    className="h-full bg-[#be185d] transition-[width] duration-300"
                                    style={{ width: `${((answererCurrentQ + 1) / QUESTIONS.length) * 100}%` }}
                                />
                            </div>

                            <h3 className="font-serif-display text-lg font-semibold text-[#260917] sm:text-xl">
                                {QUESTIONS[answererCurrentQ].titleFriend(targetName)}
                            </h3>

                            <div className="mt-5 space-y-3">
                                {QUESTIONS[answererCurrentQ].options.map((optText, idx) => {
                                    const correctIdx = targetAnswers[answererCurrentQ];
                                    let btnStyle =
                                        "border-[#fecdd3] bg-[#fff5f6]/70 text-[#260917] hover:border-[#fb7185] hover:bg-[#fff1f2]";

                                    if (selectedOption !== null) {
                                        if (idx === correctIdx) {
                                            btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold";
                                        } else if (idx === selectedOption) {
                                            btnStyle = "border-rose-400 bg-rose-100 text-rose-900";
                                        } else {
                                            btnStyle = "border-[#ffe4e6] bg-[#fff5f6]/40 text-[#883d52] opacity-60";
                                        }
                                    }

                                    return (
                                        <button
                                            key={idx}
                                            type="button"
                                            disabled={selectedOption !== null}
                                            onClick={() => handleAnswererPickOption(idx)}
                                            className={`flex w-full cursor-pointer items-center justify-between rounded-xl border p-4 text-left text-sm transition-colors duration-200 disabled:cursor-default ${btnStyle}`}
                                        >
                                            <span>{optText}</span>
                                            {selectedOption !== null && idx === correctIdx && (
                                                <CheckCircle2 size={18} strokeWidth={1.5} className="shrink-0 text-emerald-600" />
                                            )}
                                            {selectedOption !== null && idx === selectedOption && idx !== correctIdx && (
                                                <XCircle size={18} strokeWidth={1.5} className="shrink-0 text-rose-600" />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {answererStep === "result" && (
                        <div className="text-center">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#fecdd3] bg-[#fff1f2] px-3 py-1 text-xs font-medium text-[#9f1239]">
                                Quiz Completed
                            </span>

                            <h2 className="font-serif-display mt-3 text-2xl font-semibold text-[#260917] sm:text-3xl">
                                {answererName} &amp; {targetName}
                            </h2>

                            <div className="velvet-surface mt-4 rounded-2xl border border-rose-200/15 p-6 text-white">
                                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-rose-200/25 bg-[#be185d] text-white">
                                    <span className="font-serif-display tabular-nums text-2xl font-semibold">
                                        {correctCount}/{QUESTIONS.length}
                                    </span>
                                </div>

                                <div className="mt-4">
                                    <span className={`inline-block rounded-full border px-3 py-1 text-xs font-semibold ${scoreTier.color}`}>
                                        {scoreTier.badge}
                                    </span>
                                    <h3 className="font-serif-display tabular-nums mt-2 text-xl font-semibold text-white">
                                        {scoreTier.title} ({finalPercent}%)
                                    </h3>
                                    <p className="mt-2 text-xs text-rose-100/85 sm:text-sm">
                                        {scoreTier.desc}
                                    </p>
                                </div>
                            </div>

                            {/* Share result with friend */}
                            <div className="mx-auto mt-6 max-w-md space-y-3">
                                <a
                                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappReplyText)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#15803d] py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#166534]"
                                >
                                    <MessageCircle size={18} strokeWidth={1.5} />
                                    Send Score to {targetName} on WhatsApp
                                </a>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setMode("create");
                                        setCreatorStep("name");
                                    }}
                                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#fecdd3] bg-[#fff5f6] py-3.5 text-sm font-semibold text-[#be185d] transition-colors duration-200 hover:bg-[#ffe4e6]"
                                >
                                    <Sparkles size={16} strokeWidth={1.5} />
                                    Now Create YOUR Own Quiz (Put on Status)
                                </button>

                                <Link
                                    href={`/?name1=${encodeURIComponent(answererName)}&name2=${encodeURIComponent(targetName)}`}
                                    className="flex items-center justify-center gap-1.5 rounded-xl border border-[#fecdd3] bg-white py-2.5 text-xs font-semibold text-[#be185d] transition-colors duration-200 hover:bg-[#fff1f2]"
                                >
                                    <Heart size={14} strokeWidth={1.5} className="text-[#be185d]" />
                                    Also Run FLAMES with {targetName}
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* MODE B: CREATING YOUR OWN QUIZ */}
            {mode === "create" && (
                <div>
                    {creatorStep === "name" && (
                        <div>
                            <div className="text-center">
                                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#fecdd3] bg-[#fff1f2] px-3 py-1 text-xs font-medium text-[#9f1239]">
                                    <Sparkles size={13} strokeWidth={1.5} className="text-[#be185d]" />
                                    Create Friendship Dare 2026
                                </span>
                                <h2 className="font-serif-display mt-3 text-2xl font-semibold text-[#260917] sm:text-3xl">
                                    Create Your Friendship Quiz
                                </h2>
                                <p className="mt-2 text-sm text-[#6d283d]">
                                    Answer 6 quick questions about yourself, get your custom WhatsApp dare link, and see how well your friends actually know you!
                                </p>
                            </div>

                            <form onSubmit={handleStartCreatorQuiz} className="mx-auto mt-6 max-w-md space-y-4">
                                <div>
                                    <label className="mb-1.5 block text-xs font-medium text-[#6d283d]">
                                        Your Name
                                    </label>
                                    <div className="relative">
                                        <input
                                            type="text"
                                            value={creatorName}
                                            onChange={(e) => setCreatorName(e.target.value)}
                                            placeholder="Enter your name (e.g. Rahul, Sneha)..."
                                            maxLength={30}
                                            required
                                            className="w-full rounded-xl border border-[#fecdd3] bg-[#fff5f6]/60 px-4 py-3 text-sm text-[#260917] placeholder-[#883d52]/50 transition-colors duration-200 focus:border-[#be185d] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#be185d]/15"
                                        />
                                        <User
                                            size={16}
                                            strokeWidth={1.5}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#883d52]"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={!creatorName.trim()}
                                    className="w-full cursor-pointer rounded-xl bg-[#be185d] py-3.5 text-sm font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#9f1239] disabled:cursor-not-allowed disabled:opacity-55"
                                >
                                    Start Answering Your 6 Questions
                                </button>
                            </form>
                        </div>
                    )}

                    {creatorStep === "questions" && (
                        <div>
                            <div className="mb-4 flex items-center justify-between text-xs font-medium text-[#883d52]">
                                <span>
                                    Creator: <strong className="font-semibold text-[#be185d]">{creatorName}</strong>
                                </span>
                                <span className="tabular-nums">
                                    Question {creatorCurrentQ + 1} of {QUESTIONS.length}
                                </span>
                            </div>
                            <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-[#ffe4e6]">
                                <div
                                    className="h-full bg-[#be185d] transition-[width] duration-300"
                                    style={{ width: `${((creatorCurrentQ + 1) / QUESTIONS.length) * 100}%` }}
                                />
                            </div>

                            <span className="text-xs font-semibold text-[#be185d]">
                                Choose YOUR answer:
                            </span>
                            <h3 className="font-serif-display mt-1 text-lg font-semibold text-[#260917] sm:text-xl">
                                {QUESTIONS[creatorCurrentQ].titleCreator}
                            </h3>

                            <div className="mt-5 space-y-3">
                                {QUESTIONS[creatorCurrentQ].options.map((optText, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => handleCreatorPickOption(idx)}
                                        className="w-full cursor-pointer rounded-xl border border-[#fecdd3] bg-[#fff5f6]/70 p-4 text-left text-sm font-medium text-[#260917] transition-colors duration-200 hover:border-[#be185d] hover:bg-[#fff1f2]"
                                    >
                                        {optText}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {creatorStep === "ready" && (
                        <div className="text-center">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#fecdd3] bg-[#fff1f2] px-3 py-1 text-xs font-medium text-[#9f1239]">
                                Quiz Ready
                            </span>

                            <h2 className="font-serif-display mt-3 text-2xl font-semibold text-[#260917] sm:text-3xl">
                                Your Quiz Link is Ready, {creatorName}
                            </h2>
                            <p className="mt-2 text-sm text-[#6d283d]">
                                Share this on your WhatsApp Status or send it to friends. See who gets 6/6!
                            </p>

                            <div className="mx-auto mt-6 max-w-md space-y-4">
                                <div className="rounded-2xl border border-[#fecdd3] bg-[#fff1f2] p-4 text-left">
                                    <span className="text-xs font-medium text-[#883d52]">
                                        Your Challenge Link
                                    </span>
                                    <div className="mt-1.5 flex items-center justify-between gap-2 overflow-hidden rounded-xl border border-[#fecdd3] bg-white px-3 py-2.5 text-xs font-medium text-[#260917]">
                                        <span className="truncate">{generatedLink}</span>
                                        <button
                                            type="button"
                                            onClick={() => handleCopy(generatedLink)}
                                            className="shrink-0 cursor-pointer font-semibold text-[#be185d] hover:text-[#9f1239]"
                                            aria-label="Copy quiz link"
                                        >
                                            {copied ? <Check size={16} strokeWidth={1.5} /> : <Copy size={16} strokeWidth={1.5} />}
                                        </button>
                                    </div>
                                </div>

                                <a
                                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                                        whatsappCreatorShareText
                                    )}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#15803d] py-3.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#166534]"
                                >
                                    <Share2 size={18} strokeWidth={1.5} />
                                    Share on WhatsApp Status
                                </a>

                                <button
                                    type="button"
                                    onClick={() => handleCopy(generatedLink)}
                                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#fecdd3] bg-white py-3.5 text-sm font-semibold text-[#260917] transition-colors duration-200 hover:bg-[#fff5f6]"
                                >
                                    {copied ? (
                                        <>
                                            <CheckCircle2 size={18} strokeWidth={1.5} className="text-emerald-600" />
                                            Copied to Clipboard
                                        </>
                                    ) : (
                                        <>
                                            <Copy size={18} strokeWidth={1.5} />
                                            Copy Link for Instagram Story / Bio
                                        </>
                                    )}
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setCreatorStep("name");
                                        setCreatorName("");
                                        setGeneratedLink("");
                                    }}
                                    className="inline-flex cursor-pointer items-center gap-1.5 pt-2 text-xs font-medium text-[#883d52] hover:text-[#260917]"
                                >
                                    <RotateCcw size={13} strokeWidth={1.5} />
                                    Create a new quiz
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
