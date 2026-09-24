"use client";

import { AdsterraAd } from "@/components/AdsterraAd";
import { usePathname } from "next/navigation";

/**
 * Global ad wrapper injected at layout level.
 * Shows a 728x90 leaderboard (desktop) / 320x50 (mobile) above footer on every page,
 * and a native banner after main content.
 * Skips /embed page (meant for iframe embedding).
 * ponytail: one component in layout beats editing 17 page files
 */
export function GlobalAds() {
  const pathname = usePathname();

  // Don't show ads on embed page or legal pages
  if (pathname === "/embed" || pathname === "/privacy-policy" || pathname === "/terms-and-conditions" || pathname === "/disclaimer") {
    return null;
  }

  return (
    <div className="global-ads">
      {/* Leaderboard above footer — desktop */}
      <AdsterraAd
        format="banner"
        atKey="e7d5eee1f08eed1236b9fd20fc012397"
        width={728}
        height={90}
        className="my-8 mx-auto hidden md:flex"
      />
      {/* Mobile banner above footer */}
      <AdsterraAd
        format="banner"
        atKey="0dea668074edc28414f780d4caf3c305"
        width={320}
        height={50}
        className="my-8 mx-auto md:hidden"
      />
    </div>
  );
}
