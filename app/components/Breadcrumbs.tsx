import Link from "next/link";
import { Home, ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
  tone?: "light" | "dark";
}

export function Breadcrumbs({ items, className = "", tone = "light" }: BreadcrumbsProps) {
  const isDark = tone === "dark";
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
        className={`flex items-center text-xs sm:text-sm ${
          isDark ? "text-[#fda4af]" : "text-[#883d52]"
        } ${className}`}
      >
        <ol className="inline-flex flex-wrap items-center gap-1 sm:gap-2">
          <li className="inline-flex items-center">
            <Link
              href="/"
              className={`inline-flex items-center gap-1.5 font-medium transition-colors ${
                isDark ? "text-[#fda4af] hover:text-[#fff5f6]" : "text-[#883d52] hover:text-[#be185d]"
              }`}
            >
              <Home
                className={`h-3.5 w-3.5 ${isDark ? "text-[#fda4af]" : "text-[#883d52]"}`}
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span>Home</span>
            </Link>
          </li>

          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li key={idx} className="inline-flex items-center gap-1 sm:gap-2">
                <ChevronRight
                  className={`h-3.5 w-3.5 shrink-0 ${isDark ? "text-[#fb7185]/60" : "text-[#fda4af]"}`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className={`font-medium transition-colors ${
                      isDark ? "text-[#fda4af] hover:text-[#fff5f6]" : "text-[#883d52] hover:text-[#be185d]"
                    }`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    className={`line-clamp-1 max-w-[200px] font-medium sm:max-w-xs ${
                      isDark ? "text-[#fff5f6]" : "text-[#260917]"
                    }`}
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
