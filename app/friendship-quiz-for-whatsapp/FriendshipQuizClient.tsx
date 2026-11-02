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
    ArrowRight,
} from "lucide-react";
import confetti from "canvas-confetti";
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
            "🍗 Biryani (Anytime, anywhere)",
            "🍕 Pizza, Burgers & Fries",
            "🥟 Street Food (Chaat, Momos, Golgappe)",
            "🍜 Maggi & Ghar ka Khana",
        ],
    },
    {
        titleCreator: "What is YOUR typical weekend mood?",
        titleFriend: (name: string) => `What is ${name}'s typical weekend mood?`,
        options: [
            "😴 Sleep till noon & binge movies/shows",
            "☕ Hanging out at cafes with friends",
            "🚗 Spontaneous road trips & drives",
            "📱 Scrolling Reels & gaming all day",
        ],
    },
    {
        titleCreator: "What is YOUR biggest bad habit or toxic trait?",
        titleFriend: (name: string) => `What is ${name}'s biggest bad habit?`,
        options: [
            "👻 Leaving texts on seen & replying late",
            "🧠 Overthinking every tiny detail at 2 AM",
            "💸 Impulsive shopping & ordering food",
            "⏰ Being chronically late for every plan",
        ],
    },
    {
        titleCreator: "What is YOUR dream vacation destination?",
        titleFriend: (name: string) => `What is ${name}'s dream vacation?`,
        options: [
            "🏔️ Mountains (Manali, Ladakh, Alps)",
            "🏖️ Beach & Sunsets (Goa, Maldives)",
            "✈️ Exploring Europe or historic cities",
            "🏡 Quiet luxury staycation / forest cabin",
        ],
    },
    {
        titleCreator: "What do YOU do when you are genuinely super angry?",
        titleFriend: (name: string) => `What does ${name} do when they are super angry?`,
        options: [
            "🤐 Go completely silent and ignore everyone",
            "🗣️ Vent and rant to my best friend for hours",
            "🍕 Eat comfort food and sleep it off",
            "🎧 Put on headphones, loud music & isolate",
        ],
    },
    {
        titleCreator: "What is YOUR unofficial secret superpower?",
        titleFriend: (name: string) => `What is ${name}'s secret superpower?`,
        options: [
            "🕵️ Spotting fake people in under 2 minutes",
            "😂 Making anyone laugh even in bad situations",
            "💡 Giving elite relationship advice while single",
            "🛌 The ability to fall asleep anywhere, anytime",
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

    // ─── CREATOR STATE ───
    const [creatorName, setCreatorName] = useState<string>("");
    const [creatorStep, setCreatorStep] = useState<"name" | "questions" | "ready">("name");
    const [creatorCurrentQ, setCreatorCurrentQ] = useState<number>(0);
    const [creatorAnswers, setCreatorAnswers] = useState<number[]>([]);
    const [generatedLink, setGeneratedLink] = useState<string>("");

    // ─── ANSWERER / FRIEND STATE ───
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

    // ─── CREATOR HANDLERS ───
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
            // Done! Generate Link
            const baseUrl =
                typeof window !== "undefined" ? window.location.origin : "https://www.flamecalculator.in";
            const encodedAnswers = next.join("");
            const link = `${baseUrl}/friendship-quiz-for-whatsapp?by=${encodeURIComponent(
                creatorName.trim()
            )}&a=${encodedAnswers}`;

            setGeneratedLink(link);
            setCreatorStep("ready");

            if (soundManager.isEnabled()) soundManager.playCelebration();
            confetti({
                particleCount: 90,
                spread: 75,
                origin: { y: 0.6 },
                colors: ["#10b981", "#3b82f6", "#ec4899", "#f59e0b", "#8b5cf6"],
            });
        }
    };

    // ─── ANSWERER HANDLERS ───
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
        if (selectedOption !== null) return; // Prevent double clicking
        setSelectedOption(chosenIdx);

        const correctIdx = targetAnswers[answererCurrentQ];
        const isCorrect = chosenIdx === correctIdx;

        if (isCorrect) {
            setCorrectCount((prev) => prev + 1);
            if (soundManager.isEnabled()) soundManager.playRomanticChime();
        } else {
            if (soundManager.isEnabled()) soundManager.playPenScratch();
        }

        // Brief delay so user sees if they got it right or wrong
        setTimeout(() => {
            if (answererCurrentQ < QUESTIONS.length - 1) {
                setAnswererCurrentQ((prev) => prev + 1);
                setSelectedOption(null);
            } else {
                setAnswererStep("result");
                setSelectedOption(null);

                if (soundManager.isEnabled()) soundManager.playCelebration();
                confetti({
                    particleCount: 90,
                    spread: 80,
                    origin: { y: 0.6 },
                    colors: ["#10b981", "#3b82f6", "#ec4899", "#f59e0b"],
                });
            }
        }, 850);
    };

    const handleCopy = async (textToCopy: string) => {
        try {
            await navigator.clipboard.writeText(textToCopy);
            setCopied(true);
            toast.success("Link copied to clipboard!");
            setTimeout(() => setCopied(false), 2500);
        } catch {
            toast.error("Could not copy link");
        }
    };

    const whatsappCreatorShareText = generatedLink
        ? `🔥 Dare for all my friends! How well do you actually know ${creatorName}? Take my 6-question Friendship Quiz and prove it 👉 ${generatedLink}`
        : "";

    const finalPercent = Math.round((correctCount / QUESTIONS.length) * 100);

    const getScoreTier = (score: number) => {
        if (score >= 5) {
            return {
                title: "Soul Twins 🤞",
                badge: "God-Tier BFF",
                color: "text-emerald-700 bg-emerald-50 border-emerald-200",
                desc: `You know ${targetName} inside out! You two share one brain cell.`,
            };
        }
        if (score >= 3) {
            return {
                title: "Ride-or-Die Besties 🛡️",
                badge: "Solid Bond",
                color: "text-blue-700 bg-blue-50 border-blue-200",
                desc: `Great score! You know ${targetName} very well, with just a few surprise secrets.`,
            };
        }
        return {
            title: "Friends in Training 🌱",
            badge: "Time to Catch Up!",
            color: "text-amber-700 bg-amber-50 border-amber-200",
            desc: `${targetName} surprised you on a few questions! Time to meet up and gossip.`,
        };
    };

    const scoreTier = getScoreTier(correctCount);

    const whatsappReplyText = `Hey ${targetName}! 🙈 I just took your Friendship Quiz and scored ${correctCount}/${QUESTIONS.length} (${finalPercent}%)! We got ${scoreTier.title}! Check my score 👉 https://www.flamecalculator.in/friendship-quiz-for-whatsapp?by=${encodeURIComponent(
        targetName
    )}&a=${initialA}`;

    return (
        <div className="rounded-3xl border border-emerald-200/90 bg-white/95 p-6 shadow-xl shadow-emerald-500/5 backdrop-blur-md sm:p-8">
            {/* Top Switcher */}
            {isValidQuiz && (
                <div className="mb-6 flex justify-center">
                    <div className="inline-flex rounded-full bg-slate-100 p-1 shadow-inner">
                        <button
                            type="button"
                            onClick={() => setMode("answer")}
                            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                                mode === "answer"
                                    ? "bg-white text-emerald-700 shadow-sm"
                                    : "text-slate-600 hover:text-slate-900"
                            }`}
                        >
                            🎯 Answer {targetName}&apos;s Quiz
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setMode("create");
                                setCreatorStep("name");
                            }}
                            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                                mode === "create"
                                    ? "bg-white text-emerald-700 shadow-sm"
                                    : "text-slate-600 hover:text-slate-900"
                            }`}
                        >
                            🚀 Create Your Own Quiz
                        </button>
                    </div>
                </div>
            )}

            {/* ═══════════════════════════════════════════════
                MODE A: ANSWERING FRIEND'S QUIZ
            ═══════════════════════════════════════════════ */}
            {mode === "answer" && isValidQuiz && (
                <div>
                    {answererStep === "name" && (
                        <div>
                            <div className="text-center">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-inter text-xs font-semibold text-emerald-800">
                                    <Sparkles size={13} className="text-emerald-600" />
                                    WhatsApp Friendship Challenge
                                </span>
                                <h2 className="mt-3 font-poppins text-2xl font-bold text-slate-900 sm:text-3xl">
                                    How well do you know <span className="text-emerald-600">{targetName}</span>? 🙈
                                </h2>
                                <p className="mt-2 font-inter text-sm text-slate-600">
                                    {targetName} answered 6 personal questions. Enter your name and see how many you can get right!
                                </p>
                            </div>

                            <form onSubmit={handleStartAnswerQuiz} className="mt-6 space-y-4 max-w-md mx-auto">
                                <div>
                                    <label className="mb-1 block font-inter text-xs font-semibold text-slate-700">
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
                                            className="w-full rounded-2xl border border-emerald-200 px-4 py-3 font-poppins text-sm text-slate-900 transition-all focus:border-emerald-500 focus:outline-hidden focus:ring-2 focus:ring-emerald-200"
                                        />
                                        <User
                                            size={16}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={!answererName.trim()}
                                    className="w-full rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 py-3.5 font-poppins text-sm font-bold text-white shadow-md shadow-emerald-600/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                                >
                                    Start {targetName}&apos;s Quiz 🚀
                                </button>
                            </form>
                        </div>
                    )}

                    {answererStep === "quiz" && (
                        <div>
                            <div className="mb-4 flex items-center justify-between text-xs font-semibold text-slate-500">
                                <span>
                                    Player: <strong className="text-emerald-700">{answererName}</strong>
                                </span>
                                <span>
                                    Question {answererCurrentQ + 1} of {QUESTIONS.length}
                                </span>
                            </div>
                            <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                                <div
                                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
                                    style={{ width: `${((answererCurrentQ + 1) / QUESTIONS.length) * 100}%` }}
                                />
                            </div>

                            <h3 className="font-poppins text-lg font-bold text-slate-900 sm:text-xl">
                                {QUESTIONS[answererCurrentQ].titleFriend(targetName)}
                            </h3>

                            <div className="mt-5 space-y-3">
                                {QUESTIONS[answererCurrentQ].options.map((optText, idx) => {
                                    const correctIdx = targetAnswers[answererCurrentQ];
                                    let btnStyle = "border-slate-200 bg-slate-50/70 text-slate-800 hover:border-emerald-400 hover:bg-emerald-50/50";

                                    if (selectedOption !== null) {
                                        if (idx === correctIdx) {
                                            btnStyle = "border-emerald-500 bg-emerald-100 text-emerald-900 font-bold";
                                        } else if (idx === selectedOption) {
                                            btnStyle = "border-rose-400 bg-rose-100 text-rose-900";
                                        } else {
                                            btnStyle = "border-slate-200 bg-slate-100/50 text-slate-400 opacity-60";
                                        }
                                    }

                                    return (
                                        <button
                                            key={idx}
                                            type="button"
                                            disabled={selectedOption !== null}
                                            onClick={() => handleAnswererPickOption(idx)}
                                            className={`flex w-full items-center justify-between rounded-2xl border p-4 text-left font-inter text-sm transition-all ${btnStyle}`}
                                        >
                                            <span>{optText}</span>
                                            {selectedOption !== null && idx === correctIdx && (
                                                <CheckCircle2 size={18} className="text-emerald-600 shrink-0" />
                                            )}
                                            {selectedOption !== null && idx === selectedOption && idx !== correctIdx && (
                                                <XCircle size={18} className="text-rose-600 shrink-0" />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {answererStep === "result" && (
                        <div className="text-center">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-inter text-xs font-semibold text-emerald-800">
                                Quiz Completed!
                            </span>

                            <h2 className="mt-3 font-poppins text-2xl font-bold text-slate-900 sm:text-3xl">
                                {answererName} &amp; {targetName}
                            </h2>

                            <div className="mt-4 rounded-3xl border border-emerald-200 bg-gradient-to-br from-emerald-50 via-teal-50/30 to-white p-6 shadow-inner">
                                <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30">
                                    <span className="font-poppins text-2xl font-extrabold">
                                        {correctCount}/{QUESTIONS.length}
                                    </span>
                                </div>

                                <div className="mt-4">
                                    <span className={`inline-block rounded-full border px-3 py-1 font-inter text-xs font-bold ${scoreTier.color}`}>
                                        {scoreTier.badge}
                                    </span>
                                    <h3 className="mt-2 font-poppins text-xl font-bold text-slate-900">
                                        {scoreTier.title} ({finalPercent}%)
                                    </h3>
                                    <p className="mt-2 font-inter text-xs text-slate-600 sm:text-sm">
                                        {scoreTier.desc}
                                    </p>
                                </div>
                            </div>

                            {/* Share result with friend */}
                            <div className="mt-6 space-y-3 max-w-md mx-auto">
                                <a
                                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(whatsappReplyText)}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-3.5 font-poppins text-sm font-bold text-white shadow-md shadow-emerald-500/20 transition-all hover:bg-[#20ba59] active:scale-[0.99]"
                                >
                                    <MessageCircle size={18} />
                                    Send Score to {targetName} on WhatsApp 🟢
                                </a>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setMode("create");
                                        setCreatorStep("name");
                                    }}
                                    className="flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-300 bg-white py-3.5 font-poppins text-sm font-bold text-emerald-700 shadow-xs transition-all hover:bg-emerald-50 active:scale-[0.99]"
                                >
                                    <Sparkles size={16} />
                                    Now Create YOUR Own Quiz (Put on Status) 🚀
                                </button>

                                <Link
                                    href={`/?name1=${encodeURIComponent(answererName)}&name2=${encodeURIComponent(targetName)}`}
                                    className="flex items-center justify-center gap-1.5 rounded-xl border border-pink-200 bg-pink-50/70 py-2.5 font-poppins text-xs font-bold text-pink-700 transition-colors hover:bg-pink-100"
                                >
                                    <Heart size={14} className="text-pink-500" />
                                    Also Run FLAMES with {targetName}
                                </Link>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* ═══════════════════════════════════════════════
                MODE B: CREATING YOUR OWN QUIZ
            ═══════════════════════════════════════════════ */}
            {mode === "create" && (
                <div>
                    {creatorStep === "name" && (
                        <div>
                            <div className="text-center">
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-inter text-xs font-semibold text-emerald-800">
                                    <Sparkles size={13} className="text-emerald-600" />
                                    Create Friendship Dare 2026
                                </span>
                                <h2 className="mt-3 font-poppins text-2xl font-bold text-slate-900 sm:text-3xl">
                                    Create Your Friendship Quiz
                                </h2>
                                <p className="mt-2 font-inter text-sm text-slate-600">
                                    Answer 6 quick questions about yourself, get your custom WhatsApp dare link, and see how well your friends actually know you!
                                </p>
                            </div>

                            <form onSubmit={handleStartCreatorQuiz} className="mt-6 space-y-4 max-w-md mx-auto">
                                <div>
                                    <label className="mb-1 block font-inter text-xs font-semibold text-slate-700">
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
                                            className="w-full rounded-2xl border border-emerald-200 px-4 py-3 font-poppins text-sm text-slate-900 transition-all focus:border-emerald-500 focus:outline-hidden focus:ring-2 focus:ring-emerald-200"
                                        />
                                        <User
                                            size={16}
                                            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={!creatorName.trim()}
                                    className="w-full rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 py-3.5 font-poppins text-sm font-bold text-white shadow-md shadow-emerald-600/25 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50"
                                >
                                    Start Answering Your 6 Questions 🚀
                                </button>
                            </form>
                        </div>
                    )}

                    {creatorStep === "questions" && (
                        <div>
                            <div className="mb-4 flex items-center justify-between text-xs font-semibold text-slate-500">
                                <span>
                                    Creator: <strong className="text-emerald-700">{creatorName}</strong>
                                </span>
                                <span>
                                    Question {creatorCurrentQ + 1} of {QUESTIONS.length}
                                </span>
                            </div>
                            <div className="mb-6 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                                <div
                                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300"
                                    style={{ width: `${((creatorCurrentQ + 1) / QUESTIONS.length) * 100}%` }}
                                />
                            </div>

                            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                                Choose YOUR answer:
                            </span>
                            <h3 className="mt-1 font-poppins text-lg font-bold text-slate-900 sm:text-xl">
                                {QUESTIONS[creatorCurrentQ].titleCreator}
                            </h3>

                            <div className="mt-5 space-y-3">
                                {QUESTIONS[creatorCurrentQ].options.map((optText, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => handleCreatorPickOption(idx)}
                                        className="w-full rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 text-left font-inter text-sm font-medium text-slate-800 transition-all hover:border-emerald-500 hover:bg-emerald-50/70 active:scale-[0.99]"
                                    >
                                        {optText}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {creatorStep === "ready" && (
                        <div className="text-center">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-inter text-xs font-semibold text-emerald-800">
                                🎉 Quiz Ready!
                            </span>

                            <h2 className="mt-3 font-poppins text-2xl font-bold text-slate-900 sm:text-3xl">
                                Your Quiz Link is Ready, {creatorName}!
                            </h2>
                            <p className="mt-2 font-inter text-sm text-slate-600">
                                Share this on your WhatsApp Status or send it to friends. See who gets 6/6!
                            </p>

                            <div className="mt-6 space-y-4 max-w-md mx-auto">
                                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-4 text-left">
                                    <span className="font-inter text-[11px] font-semibold text-slate-500">
                                        Your Challenge Link
                                    </span>
                                    <div className="mt-1 flex items-center justify-between gap-2 overflow-hidden rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs font-medium text-slate-700">
                                        <span className="truncate">{generatedLink}</span>
                                        <button
                                            type="button"
                                            onClick={() => handleCopy(generatedLink)}
                                            className="shrink-0 text-emerald-600 hover:text-emerald-700 font-semibold"
                                        >
                                            {copied ? <Check size={16} /> : <Copy size={16} />}
                                        </button>
                                    </div>
                                </div>

                                <a
                                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                                        whatsappCreatorShareText
                                    )}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] py-3.5 font-poppins text-sm font-bold text-white shadow-md shadow-emerald-500/20 transition-all hover:bg-[#20ba59] active:scale-[0.99]"
                                >
                                    <Share2 size={18} />
                                    Share on WhatsApp Status 🟢
                                </a>

                                <button
                                    type="button"
                                    onClick={() => handleCopy(generatedLink)}
                                    className="flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white py-3.5 font-poppins text-sm font-semibold text-slate-700 shadow-xs transition-all hover:bg-slate-50 active:scale-[0.99]"
                                >
                                    {copied ? (
                                        <>
                                            <CheckCircle2 size={18} className="text-emerald-500" />
                                            Copied to Clipboard!
                                        </>
                                    ) : (
                                        <>
                                            <Copy size={18} />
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
                                    className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-slate-600 pt-2"
                                >
                                    <RotateCcw size={12} />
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
