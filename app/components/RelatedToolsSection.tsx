import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";

export interface InternalLinkItem {
  title: string;
  description: string;
  href: string;
}

export const DEFAULT_RELATED_ITEMS: InternalLinkItem[] = [
  {
    title: "FLAMES Full Form & Meanings",
    description:
      "Understand what every letter in FLAMES stands for, classic vs modern interpretations, and relationship dynamics.",
    href: "/flames-full-form",
  },
  {
    title: "How to Play FLAMES with Names",
    description:
      "Step-by-step tutorial on calculating FLAMES on paper, cancelling common letters, and circular counting.",
    href: "/how-to-play-flames",
  },
  {
    title: "FLAMES Game Online",
    description:
      "Play the classic FLAMES relationship game online with instant calculation and shareable story cards.",
    href: "/flames-game-online",
  },
  {
    title: "FLAMES Calculator Master Guide",
    description:
      "A comprehensive breakdown of the FLAMES calculation algorithm, letter cancellations, and full acronym meanings.",
    href: "/flames-calculator-guide",
  },
  {
    title: "Retro Name Compatibility Games",
    description:
      "Relive nostalgic paper-and-pen romance games including classic FLAMES, MASH, and love-percentage methods.",
    href: "/name-compatibility-game",
  },
  {
    title: "True Love Test on Paper",
    description:
      "Step-by-step guide to the classic paper-based compatibility test and how it compares to online calculators.",
    href: "/true-love-test-on-paper",
  },
  {
    title: "Name Matching for Marriage",
    description:
      "Discover the art of name matching for marriage compatibility and numerology insights.",
    href: "/name-matching-for-marriage",
  },
  {
    title: "Gun Milan Horoscope Matching",
    description:
      "Explore the Vedic Ashtakoota 36 Guna matchmaking system and how horoscopes compare compatibility.",
    href: "/gun-milan",
  },
  {
    title: "Friendship Quiz for WhatsApp",
    description:
      "Fun and engaging friendship quiz templates and questions to challenge your best friends on WhatsApp.",
    href: "/friendship-quiz-for-whatsapp",
  },
];

interface RelatedToolsSectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  items?: InternalLinkItem[];
}

export const RelatedToolsSection = ({
  id = "related-tools",
  eyebrow = "Related Articles & Tools",
  title = "Explore More Relationship & Compatibility Guides",
  description = "Dive into our curated selection of articles to learn more about name compatibility, friendship quizzes, and relationship dynamics.",
  items = DEFAULT_RELATED_ITEMS,
}: RelatedToolsSectionProps) => {
  return (
    <section
      id={id}
      className="bg-[radial-gradient(circle_at_top,_rgba(255,192,203,0.16),_transparent_60%)] px-5 py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-3xl">
          <p className="font-inter text-xs font-semibold uppercase tracking-[0.2em] text-pink-500">
            {eyebrow}
          </p>
          <h2 className="mt-4 font-poppins text-3xl font-medium tracking-tight text-slate-900 sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 font-inter text-base leading-relaxed text-slate-600 sm:text-lg">
            {description}
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item, index) => (
            <Link
              key={item.href}
              href={item.href}
              data-testid={`related-tool-${index}`}
              className="group rounded-[1.75rem] border border-slate-200/80 bg-white/70 p-6 shadow-[0_20px_45px_-24px_rgba(255,105,180,0.35)] backdrop-blur-xl transition-transform duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-24px_rgba(255,105,180,0.45)]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 to-purple-500 text-white shadow-md">
                  <Sparkles size={18} />
                </span>
                <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>

              <h3 className="mt-6 font-poppins text-xl font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-3 font-inter text-sm leading-7 text-slate-600">
                {item.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
