"use client";

import { useEffect, useRef, useState } from "react";

interface AdSenseMultiplexProps {
  className?: string;
  slot?: string;
}

export function AdSenseMultiplex({
  className = "",
  slot = "3719658587",
}: AdSenseMultiplexProps) {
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
      console.debug("AdSense multiplex ad notice:", err);
    }
  }, []);

  if (unfilled) {
    return null;
  }

  return (
    <div
      className={`adsense-multiplex-container mx-auto my-8 w-full max-w-5xl px-4 text-center overflow-hidden transition-all ${className}`}
    >
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: "block", minHeight: "120px" }}
        data-ad-client="ca-pub-1846137430180625"
        data-ad-slot={slot}
        data-ad-format="autorelaxed"
      />
    </div>
  );
}
