import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft, Sparkles } from "lucide-react";

interface InfoPageSection {
    title: string;
    body: string;
    bullets?: string[];
}

interface InfoPageProps {
    eyebrow: string;
    title: string;
    intro: string;
    sections: InfoPageSection[];
    icon?: ReactNode;
    highlightTitle: string;
    highlightBody: string;
    highlightBullets?: string[];
}

export function InfoPage({
    eyebrow,
    title,
    intro,
    sections,
    icon = <Sparkles size={16} />,
    highlightTitle,
    highlightBody,
    highlightBullets = [],
}: InfoPageProps) {
    return (
        <main className="flex-1 bg-[radial-gradient(circle_at_top,_rgba(244,114,182,0.14),_transparent_45%)] px-5 py-24 sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-6xl flex-col gap-8">
                <Link
                    href="/"
                    data-testid="back-home-link"
                    className="inline-flex w-fit items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-3 py-2 text-sm text-pink-600 transition hover:bg-pink-50"
                >
                    <ArrowLeft size={16} />
                    Back to home
                </Link>

                <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                    <section className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-[0_20px_80px_-24px_rgba(15,23,42,0.2)] backdrop-blur sm:p-10">
                        <div className="inline-flex items-center gap-2 rounded-full border border-pink-100 bg-pink-50 px-3 py-1 text-sm font-medium text-pink-600">
                            {icon}
                            <span>{eyebrow}</span>
                        </div>

                        <h1 className="mt-5 font-poppins text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                            {title}
                        </h1>

                        <p className="mt-4 max-w-2xl font-inter text-base leading-8 text-slate-600">
                            {intro}
                        </p>

                        <div className="mt-8 rounded-[1.5rem] border border-slate-200 bg-slate-50/80 p-5">
                            <h2 className="font-poppins text-xl font-semibold text-slate-900">
                                {highlightTitle}
                            </h2>
                            <p className="mt-3 font-inter text-sm leading-7 text-slate-600">
                                {highlightBody}
                            </p>

                            {highlightBullets.length > 0 ? (
                                <ul className="mt-4 space-y-2">
                                    {highlightBullets.map((item) => (
                                        <li key={item} className="flex gap-2 font-inter text-sm text-slate-600">
                                            <span className="mt-1 h-2.5 w-2.5 rounded-full bg-pink-500" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : null}
                        </div>
                    </section>

                    <section className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-[0_20px_80px_-24px_rgba(15,23,42,0.45)] sm:p-10">
                        <div className="space-y-6">
                            {sections.map((section) => (
                                <div key={section.title} className="rounded-[1.25rem] border border-slate-800 bg-slate-900/70 p-5">
                                    <h2 className="font-poppins text-xl font-semibold text-white">
                                        {section.title}
                                    </h2>
                                    <p className="mt-3 font-inter text-sm leading-7 text-slate-300">
                                        {section.body}
                                    </p>
                                    {section.bullets && section.bullets.length > 0 ? (
                                        <ul className="mt-4 space-y-2">
                                            {section.bullets.map((bullet) => (
                                                <li key={bullet} className="flex gap-2 font-inter text-sm text-slate-300">
                                                    <span className="mt-1 h-2.5 w-2.5 rounded-full bg-pink-500" />
                                                    <span>{bullet}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : null}
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </main>
    );
}
