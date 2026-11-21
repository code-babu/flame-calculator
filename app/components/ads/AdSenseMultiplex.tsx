"use client";

import { useEffect, useRef } from "react";

interface AdSenseMultiplexProps {
  className?: string;
  slot?: string;
}

export function AdSenseMultiplex({
  className = "",
  slot = "3719658587",
}: AdSenseMultiplexProps) {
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
      console.debug("AdSense multiplex ad notice:", err);
    }
  }, []);

  return (
    <div
      className={`adsense-multiplex-container mx-auto my-12 w-full max-w-5xl px-4 text-center ${className}`}
    >
      <div className="mx-auto overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6">
        <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Recommended Stories &amp; Sponsored Links
          </span>
          <span className="text-[10px] uppercase tracking-wider text-slate-400">
            Ads by Google
          </span>
        </div>
        <div className="w-full flex min-h-[250px] sm:min-h-[320px] items-center justify-center overflow-hidden">
          <ins
            ref={adRef}
            className="adsbygoogle w-full"
            style={{ display: "block", width: "100%" }}
            data-ad-client="ca-pub-1846137430180625"
            data-ad-slot={slot}
            data-ad-format="autorelaxed"
          />
        </div>
      </div>
    </div>
  );
}
