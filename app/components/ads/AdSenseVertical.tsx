"use client";

import { AdSlotBase } from "./AdSlotBase";

interface AdSenseVerticalProps {
  className?: string;
  slot?: string;
}

export function AdSenseVertical({
  className = "",
  slot = "9654511549",
}: AdSenseVerticalProps) {
  return (
    <AdSlotBase
      slot={slot}
      format="auto"
      fullWidthResponsive
      eager={false}
      asAside
      minHeightClass="min-h-[250px]"
      containerClassName="adsense-vertical-container mx-auto my-6 w-full max-w-4xl px-4 text-center sm:px-6"
      className={className}
    />
  );
}
