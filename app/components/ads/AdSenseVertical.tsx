"use client";

import { useEffect, useRef } from "react";

interface AdSenseVerticalProps {
  className?: string;
  slot?: string;
}

export function AdSenseVertical({
  className = "",
  slot = "9654511549",
}: AdSenseVerticalProps) {
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    try {
      if (typeof window !== "undefined" && adRef.current) {
        const isLoaded = adRef.current.getAttribute("data-adsbygoogle-status");
        if (!isLoaded) {
          (window.adsbygoogle = window.adsbygoogle || []).push({});
        }
      }
    } catch (err) {
      console.debug("AdSense vertical ad notice:", err);
    }
  }, []);

  return (
    <aside
      className={`adsense-vertical-container mx-auto my-6 w-full max-w-[336px] overflow-hidden text-center ${className}`}
      aria-label="Sponsored Advertisement"
    >
      <div className="overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/60 p-2 sm:p-3">
        <span className="mb-1 block text-[10px] font-medium uppercase tracking-widest text-slate-400">
          Advertisement
        </span>
        <div className="w-full flex min-h-[250px] sm:min-h-[600px] items-center justify-center overflow-hidden">
          <ins
            ref={adRef}
            className="adsbygoogle w-full"
            style={{ display: "block", width: "100%" }}
            data-ad-client="ca-pub-1846137430180625"
            data-ad-slot={slot}
            data-ad-format="auto"
            data-full-width-responsive="true"
          />
        </div>
      </div>
    </aside>
  );
}
