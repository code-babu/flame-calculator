"use client";

import { useEffect, useRef, useState } from "react";

interface AdSlotBaseProps {
  slot: string;
  format?: "auto" | "autorelaxed";
  fullWidthResponsive?: boolean;
  eager?: boolean;
  minHeightClass?: string;
  className?: string;
  containerClassName?: string;
  asAside?: boolean;
}

/**
 * Shared AdSense slot with viewport-gated lazy push and unfilled collapse.
 */
export function AdSlotBase({
  slot,
  format = "auto",
  fullWidthResponsive = true,
  eager = false,
  minHeightClass = "min-h-[100px]",
  className = "",
  containerClassName = "adsense-display-container mx-auto my-6 w-full max-w-4xl px-4 text-center sm:px-6",
  asAside = false,
}: AdSlotBaseProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const adRef = useRef<HTMLModElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState<boolean>(
    () => eager || typeof IntersectionObserver === "undefined"
  );
  const [unfilled, setUnfilled] = useState<boolean>(false);

  useEffect(() => {
    if (shouldLoad) return;
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [eager, shouldLoad]);

  useEffect(() => {
    if (!shouldLoad || unfilled) return;
    const ins = adRef.current;
    if (!ins || typeof window === "undefined") return;

    try {
      if (!ins.getAttribute("data-adsbygoogle-status")) {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      }

      const observer = new MutationObserver(() => {
        if (ins.getAttribute("data-ad-status") === "unfilled") {
          setUnfilled(true);
        }
      });

      observer.observe(ins, {
        attributes: true,
        attributeFilter: ["data-ad-status"],
      });

      return () => observer.disconnect();
    } catch {
      // AdSense script not yet ready or blocked
    }
  }, [shouldLoad, unfilled]);

  if (unfilled) {
    return null;
  }

  const Wrapper = asAside ? "aside" : "div";

  return (
    <Wrapper
      ref={containerRef}
      aria-label="Advertisement"
      className={`${containerClassName} ${minHeightClass} ${className}`.trim()}
    >
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block" }}
        data-ad-client="ca-pub-1846137430180625"
        data-ad-slot={slot}
        data-ad-format={format}
        {...(fullWidthResponsive ? { "data-full-width-responsive": "true" } : {})}
      />
    </Wrapper>
  );
}
