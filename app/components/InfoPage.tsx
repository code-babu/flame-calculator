import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Flame, Mail } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { AdSenseDisplay } from "@/components/ads";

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
    currentHref?: string;
    lastUpdated?: string;
}

const LEGAL_LINKS = [
    { href: "/privacy-policy", label: "Privacy Policy" },
    { href: "/terms-and-conditions", label: "Terms & Conditions" },
    { href: "/disclaimer", label: "Disclaimer" },
    { href: "/contact", label: "Contact Us" },
];

/**
 * Clean editorial shell for site-wide legal and policy documents.
 */
export function InfoPage({
    eyebrow,
    title,
    intro,
    sections,
    icon = <Flame size={16} strokeWidth={1.5} />,
    highlightTitle,
    highlightBody,
    highlightBullets = [],
    currentHref,
    lastUpdated = "November 2026",
}: InfoPageProps) {
    return (
        <main className="min-h-screen flex-1 bg-[#fff5f6] text-[#260917] antialiased">
            <PageHero
                breadcrumbs={[
                    { label: "Home", href: "/" },
                    { label: eyebrow },
                ]}
                eyebrow={eyebrow}
                title={title}
                description={intro}
                align="left"
                maxWidth="4xl"
            >
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-rose-200/15 pt-5 text-xs text-[#fecdd3]/80 tabular-nums">
                    <span>Updated: {lastUpdated}</span>
                    <span>Scope: flamecalculator.in</span>
                    <a
                        href="mailto:biosstyle909@gmail.com"
                        className="inline-flex items-center gap-1.5 text-[#fda4af] hover:text-white transition-colors cursor-pointer"
                    >
                        <Mail size={14} strokeWidth={1.5} />
                        <span>biosstyle909@gmail.com</span>
                    </a>
                </div>
            </PageHero>

            <div className="mx-auto max-w-4xl px-6">
                <AdSenseDisplay eager variant="top" className="mt-8" />
            </div>

            <div className="mx-auto max-w-4xl px-6 py-12 space-y-8">
                {/* Summary Callout */}
                <section className="rounded-2xl border border-[#fecdd3] border-l-4 border-l-[#be185d] bg-[#fff1f2] p-6 sm:p-8 shadow-xs">
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-[#be185d]">
                        {icon}
                        <span>{highlightTitle}</span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4c1026]">
                        {highlightBody}
                    </p>

                    {highlightBullets.length > 0 && (
                        <ul className="mt-4 space-y-2.5">
                            {highlightBullets.map((item) => (
                                <li key={item} className="flex items-start gap-2.5 text-sm text-[#6d283d]">
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#be185d]" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                {/* Numbered Policy Clauses */}
                <article className="space-y-4">
                    {sections.map((section, idx) => (
                        <Fragment key={section.title}>
                            <section className="rounded-2xl border border-[#fecdd3] bg-white p-6 sm:p-8 shadow-xs">
                                <div className="flex items-baseline gap-3">
                                    <span className="font-mono text-xs font-medium text-[#be185d] tabular-nums shrink-0">
                                        {String(idx + 1).padStart(2, "0")}
                                    </span>
                                    <h2 className="font-serif-display text-xl font-medium tracking-[-0.01em] text-[#260917]">
                                        {section.title.replace(/^\d+\.\s*/, "")}
                                    </h2>
                                </div>

                                <p className="mt-3 pl-7 text-sm leading-relaxed text-[#6d283d]">
                                    {section.body}
                                </p>

                                {section.bullets && section.bullets.length > 0 && (
                                    <ul className="mt-4 space-y-2 pl-7">
                                        {section.bullets.map((bullet) => (
                                            <li key={bullet} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#6d283d]">
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#be185d]" />
                                                <span>{bullet}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </section>
                            {(idx === 1 || idx === 3 || idx === 5) && idx < sections.length - 1 && (
                                <AdSenseDisplay className="my-4 px-0" />
                            )}
                        </Fragment>
                    ))}
                </article>

                {/* Cross-Policy Footer Navigation */}
                <nav
                    aria-label="Legal and support pages"
                    className="rounded-2xl border border-[#fecdd3] bg-[#fff1f2] p-6 sm:p-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between"
                >
                    <div>
                        <h2 className="text-sm font-medium text-[#260917]">
                            Site policies &amp; direct support
                        </h2>
                        <p className="mt-1 text-xs leading-relaxed text-[#6d283d]">
                            Questions about these policies? Email{" "}
                            <a
                                href="mailto:biosstyle909@gmail.com"
                                className="font-medium text-[#be185d] underline underline-offset-4 hover:text-[#9f1239] cursor-pointer"
                            >
                                biosstyle909@gmail.com
                            </a>{" "}
                            or browse related notices.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {LEGAL_LINKS.filter((link) => link.href !== currentHref).map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="inline-flex items-center gap-1.5 rounded-xl border border-[#fecdd3] bg-white px-3.5 py-2 text-xs font-medium text-[#260917] transition-colors hover:border-[#fb7185] hover:bg-[#ffe4e6] cursor-pointer"
                            >
                                <span>{link.label}</span>
                                <ArrowRight size={14} strokeWidth={1.5} className="text-[#be185d]" />
                            </Link>
                        ))}
                    </div>
                </nav>
            </div>
        </main>
    );
}
