"use client";

import { AdSlotBase } from "./AdSlotBase";

interface AdSenseDisplayProps {
  className?: string;
  slot?: string;
  eager?: boolean;
  variant?: "top" | "in-article" | "footer";
}

const VARIANT_HEIGHT: Record<NonNullable<AdSenseDisplayProps["variant"]>, string> = {
  top: "min-h-[100px] sm:min-h-[90px]",
  "in-article": "min-h-[250px]",
  footer: "min-h-[100px] sm:min-h-[90px]",
};

export function AdSenseDisplay({
  className = "",
  slot = "6345821929",
  eager = false,
  variant = "in-article",
}: AdSenseDisplayProps) {
  return (
    <AdSlotBase
      slot={slot}
      format="auto"
      fullWidthResponsive
      eager={eager}
      minHeightClass={VARIANT_HEIGHT[variant]}
      className={className}
    />
  );
}
