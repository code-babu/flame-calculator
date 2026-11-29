"use client";

import { AdSlotBase } from "./AdSlotBase";

interface AdSenseMultiplexProps {
  className?: string;
  slot?: string;
}

export function AdSenseMultiplex({
  className = "",
  slot = "3719658587",
}: AdSenseMultiplexProps) {
  return (
    <AdSlotBase
      slot={slot}
      format="autorelaxed"
      fullWidthResponsive={false}
      eager={false}
      minHeightClass="min-h-[250px]"
      containerClassName="adsense-multiplex-container mx-auto my-6 w-full max-w-6xl px-4 text-center sm:px-6"
      className={className}
    />
  );
}
