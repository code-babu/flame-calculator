import type { ReactNode } from "react";
import { Breadcrumbs, type BreadcrumbItem } from "@/components/Breadcrumbs";

interface PageHeroProps {
    breadcrumbs: BreadcrumbItem[];
    eyebrow?: string;
    title: string;
    description: string;
    align?: "left" | "center";
    maxWidth?: "4xl" | "5xl" | "6xl";
    children?: ReactNode;
}

/**
 * Shared Velvet Claret header band used across calculator and guide subpages.
 */
export function PageHero({
    breadcrumbs,
    eyebrow,
    title,
    description,
    align = "left",
    maxWidth = "4xl",
    children,
}: PageHeroProps) {
    const widthClass =
        maxWidth === "6xl" ? "max-w-6xl" : maxWidth === "5xl" ? "max-w-5xl" : "max-w-4xl";
    const centered = align === "center";

    return (
        <header className="velvet-surface border-b border-rose-200/15 px-6 pb-14 pt-28 text-[#fff5f6] sm:pt-32">
            <div className={`mx-auto ${widthClass} ${centered ? "text-center" : "text-left"}`}>
                <Breadcrumbs
                    items={breadcrumbs}
                    tone="dark"
                    className={`mb-6 ${centered ? "justify-center" : ""}`}
                />

                {eyebrow && (
                    <p
                        className={`inline-flex items-center gap-2 text-xs font-medium text-[#fb7185] ${
                            centered ? "justify-center" : ""
                        }`}
                    >
                        <span className="h-3 w-0.5 bg-[#fb7185]" aria-hidden="true" />
                        <span>{eyebrow}</span>
                    </p>
                )}

                <h1 className="mt-3 font-serif-display text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl">
                    {title}
                </h1>

                <p
                    className={`mt-4 text-base leading-relaxed text-[#fecdd3]/85 sm:text-lg ${
                        centered ? "mx-auto max-w-2xl" : "max-w-2xl"
                    }`}
                >
                    {description}
                </p>

                {children}
            </div>
        </header>
    );
}
