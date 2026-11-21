"use client";

import { useEffect, useRef, useState } from "react";

interface AdSenseDisplayProps {
  className?: string;
  slot?: string;
}

export function AdSenseDisplay({
  className = "",
  slot = "6345821929",
}: AdSenseDisplayProps) {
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
      console.debug("AdSense display ad notice:", err);
    }
  }, []);

  if (unfilled) {
    return null;
  }

  return (
    <div
      className={`adsense-display-container mx-auto my-6 w-full max-w-4xl px-4 text-center overflow-hidden transition-all ${className}`}
    >
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block", minHeight: "90px" }}
        data-ad-client="ca-pub-1846137430180625"
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}
