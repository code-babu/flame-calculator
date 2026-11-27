import type { ReactNode } from "react";
import { Flame } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";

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
    icon = <Flame size={15} strokeWidth={1.5} />,
    highlightTitle,
    highlightBody,
    highlightBullets = [],
}: InfoPageProps) {
    return (
        <main className="flex-1 bg-[#fff5f6] px-6 py-24 sm:py-28">
            <div className="mx-auto flex max-w-6xl flex-col gap-8">
                <Breadcrumbs items={[{ label: eyebrow }]} className="w-fit" />

                <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
                    <section className="rounded-2xl border border-[#fecdd3] bg-white p-8 sm:p-10">
                        <div className="inline-flex items-center gap-2 text-xs font-medium text-[#be185d]">
                            {icon}
                            <span>{eyebrow}</span>
                        </div>

                        <h1 className="mt-4 font-serif-display text-3xl font-medium tracking-[-0.02em] text-[#260917] sm:text-4xl">
                            {title}
                        </h1>

                        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#6d283d]">
                            {intro}
                        </p>

                        <div className="mt-8 rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-5">
                            <h2 className="text-lg font-medium text-[#260917]">
                                {highlightTitle}
                            </h2>
                            <p className="mt-2 text-sm leading-relaxed text-[#6d283d]">
                                {highlightBody}
                            </p>

                            {highlightBullets.length > 0 ? (
                                <ul className="mt-4 space-y-2">
                                    {highlightBullets.map((item) => (
                                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#6d283d]">
                                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#be185d]" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : null}
                        </div>
                    </section>

                    <section className="velvet-surface rounded-2xl border border-rose-200/15 p-8 text-[#fff5f6] sm:p-10">
                        <div className="space-y-4">
                            {sections.map((section) => (
                                <div key={section.title} className="rounded-xl border border-rose-200/15 bg-[#340e21]/90 p-5">
                                    <h2 className="text-lg font-medium text-white">
                                        {section.title}
                                    </h2>
                                    <p className="mt-2 text-sm leading-relaxed text-[#fecdd3]/85">
                                        {section.body}
                                    </p>
                                    {section.bullets && section.bullets.length > 0 ? (
                                        <ul className="mt-3 space-y-2">
                                            {section.bullets.map((bullet) => (
                                                <li key={bullet} className="flex items-start gap-2.5 text-sm text-[#fecdd3]/85">
                                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#fb7185]" />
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
