"use client";

import { useEffect, useRef, useState } from "react";

interface AdSenseVerticalProps {
  className?: string;
  slot?: string;
}

export function AdSenseVertical({
  className = "",
  slot = "9654511549",
}: AdSenseVerticalProps) {
  const adRef = useRef<HTMLModElement>(null);
  const [unfilled, setUnfilled] = useState(false);

  useEffect(() => {
    try {
      if (typeof window !== "undefined" && adRef.current) {
        const isLoaded = adRef.current.getAttribute("data-adsbygoogle-status");
        if (!isLoaded) {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        }

        // Listen for AdSense status changes (auto-collapse when unfilled)
        const observer = new MutationObserver(() => {
          const status = adRef.current?.getAttribute("data-ad-status");
          if (status === "unfilled") {
            setUnfilled(true);
          }
        });

        observer.observe(adRef.current, { attributes: true, attributeFilter: ["data-ad-status"] });
        return () => observer.disconnect();
      }
    } catch (err) {
      console.debug("AdSense vertical ad notice:", err);
    }
  }, []);

  if (unfilled) {
    return null;
  }

  return (
    <aside
      className={`adsense-vertical-container mx-auto my-6 w-full max-w-[336px] text-center overflow-hidden transition-all ${className}`}
      aria-label="Advertisement"
    >
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block", minHeight: "250px" }}
        data-ad-client="ca-pub-1846137430180625"
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}
