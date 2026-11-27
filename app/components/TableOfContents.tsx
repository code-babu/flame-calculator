import Link from "next/link";

const TOC_ITEMS = [
    { id: "#calculator", label: "Love Calculator FLAMES" },
    { id: "#flames-full-form", label: "FLAMES Full Form Meaning" },
    { id: "#how-it-works", label: "How the Algorithm Works" },
    { id: "#meaning", label: "All 6 Result Meanings" },
    { id: "#flames-examples", label: "Famous Couple Examples" },
    { id: "#flames-history", label: "History of the Game" },
    { id: "#flames-vs-others", label: "FLAMES vs Other Love Tests" },
    { id: "#interactive-tools", label: "Free Tools & Quizzes" },
    { id: "#supporting-guides", label: "Rules & Relationship Guides" },
    { id: "#faq", label: "Frequently Asked Questions" },
] as const;

export const TableOfContents = () => {
    return (
        <nav aria-label="Table of contents" className="mx-auto max-w-5xl px-6 py-12">
            <div className="rounded-2xl border border-[#fecdd3] bg-white p-6 sm:p-8">
                <h2 className="font-serif-display text-xl font-medium text-[#260917]">
                    On this page
                </h2>

                <ol className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2 sm:gap-x-8 sm:gap-y-2.5">
                    {TOC_ITEMS.map((item, i) => (
                        <li key={item.id}>
                            <Link
                                href={`/${item.id}`}
                                className="group flex items-center gap-3 rounded-lg px-2.5 py-1.5 text-[#6d283d] transition-colors duration-150 hover:bg-[#fff1f2] hover:text-[#be185d]"
                            >
                                <span className="font-mono text-xs tabular-nums text-[#be185d]">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                <span>{item.label}</span>
                            </Link>
                        </li>
                    ))}
                </ol>
            </div>
        </nav>
    );
};
