"use client";

import { useEffect } from "react";
import { runEzoic } from "@/lib/ezoic";

export default function EzoicAd({ id }: { id: number }) {
  useEffect(() => {
    runEzoic(() => {
      window.ezstandalone?.showAds?.(id);
    });

    return () => {
      runEzoic(() => {
        window.ezstandalone?.destroyPlaceholders?.(id);
      });
    };
  }, [id]);

  return (
    <div className="ezoic-ad-container min-h-[250px] w-full flex items-center justify-center my-4 overflow-hidden bg-slate-50/50 rounded-xl">
      <div id={`ezoic-pub-ad-placeholder-${id}`} />
    </div>
  );
}
