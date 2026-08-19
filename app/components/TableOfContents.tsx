import Link from "next/link";

const TOC_ITEMS = [
    { id: "#calculator", label: "Love Calculator FLAMES" },
    { id: "#flames-full-form", label: "FLAMES Full Form Meaning" },
    { id: "#how-it-works", label: "How the Algorithm Works" },
    { id: "#meaning", label: "All 6 Result Meanings" },
    { id: "#flames-examples", label: "Famous Couple Examples" },
    { id: "#flames-history", label: "History of the Game" },
    { id: "#flames-vs-others", label: "FLAMES vs Other Love Tests" },
    { id: "#faq", label: "Frequently Asked Questions" },
] as const;

export const TableOfContents = () => {
    return (
        <nav
            aria-label="Table of contents"
            className="mx-auto max-w-4xl px-5 py-12"
        >
            <div className="rounded-2xl border border-pink-100 bg-gradient-to-br from-pink-50/60 via-white to-purple-50/40 p-6 sm:p-8">
                <h2 className="font-poppins text-lg font-bold text-slate-900">
                    📖 On this page
                </h2>

                <ol className="mt-4 columns-1 gap-x-8 space-y-2 font-inter text-sm sm:columns-2 sm:text-base">
                    {TOC_ITEMS.map((item, i) => (
                        <li key={item.id}>
                            <Link
                                href={`/${item.id}`}
                                className="group inline-flex items-baseline gap-2 text-slate-600 transition-colors hover:text-pink-600"
                            >
                                <span className="font-poppins text-xs font-bold text-pink-300 group-hover:text-pink-500">
                                    {String(i + 1).padStart(2, "0")}
                                </span>
                                {item.label}
                            </Link>
                        </li>
                    ))}
                </ol>
            </div>
        </nav>
    );
};
