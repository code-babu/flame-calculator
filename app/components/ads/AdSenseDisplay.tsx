"use client";

import { useEffect, useRef } from "react";

interface AdSenseDisplayProps {
  className?: string;
  slot?: string;
}

export function AdSenseDisplay({
  className = "",
  slot = "6345821929",
}: AdSenseDisplayProps) {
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
      console.debug("AdSense display ad notice:", err);
    }
  }, []);

  return (
    <div
      className={`adsense-display-container mx-auto my-8 w-full max-w-4xl px-4 text-center ${className}`}
    >
      <div className="mx-auto overflow-hidden rounded-2xl border border-slate-100 bg-slate-50/50 p-2 sm:p-3">
        <span className="mb-1 block text-[10px] font-medium uppercase tracking-widest text-slate-400">
          Advertisement
        </span>
        <div className="w-full flex min-h-[100px] sm:min-h-[250px] items-center justify-center overflow-hidden">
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
    </div>
  );
}
