import Link from "next/link";
import { Home, ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className = "" }: BreadcrumbsProps) {
  const baseUrl = "https://www.flamecalculator.in";

  // Build Schema.org BreadcrumbList
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
      ...items.map((item, index) => {
        const itemUrl = item.href?.startsWith("http")
          ? item.href
          : item.href
          ? `${baseUrl}${item.href.startsWith("/") ? "" : "/"}${item.href}`
          : undefined;

        return {
          "@type": "ListItem",
          position: index + 2,
          name: item.label,
          ...(itemUrl ? { item: itemUrl } : {}),
        };
      }),
    ],
  };

  return (
    <>
      {/* Schema.org BreadcrumbList for SERP enhancement */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      <nav
        aria-label="Breadcrumb"
        className={`flex items-center text-xs sm:text-sm text-slate-500 ${className}`}
      >
        <ol className="inline-flex flex-wrap items-center gap-1 sm:gap-2">
          <li className="inline-flex items-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-medium text-slate-500 hover:text-pink-600 transition-colors"
            >
              <Home className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              <span>Home</span>
            </Link>
          </li>

          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={idx} className="inline-flex items-center gap-1 sm:gap-2">
                <ChevronRight
                  className="h-3.5 w-3.5 text-slate-300 shrink-0"
                  aria-hidden="true"
                />
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="font-medium text-slate-500 hover:text-pink-600 transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    className="font-semibold text-slate-800 line-clamp-1 max-w-[200px] sm:max-w-xs"
                    aria-current={isLast ? "page" : undefined}
                  >
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
