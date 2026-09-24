"use client";

import { useEffect, useRef } from "react";

type AdFormat = "banner" | "native";

interface AdsterraBannerProps {
  format: "banner";
  atKey: string;
  width: number;
  height: number;
}

interface AdsterraNativeProps {
  format: "native";
  scriptSrc: string;
  containerId: string;
}

type AdsterraAdProps = (AdsterraBannerProps | AdsterraNativeProps) & {
  className?: string;
  /** Skip lazy-loading — inject ad script immediately on mount.
   *  Use only for above-the-fold slots. */
  eager?: boolean;
};

/**
 * Adsterra ad component with zero-CLS layout reservation & breakpoint guards.
 * - Prevents global `atOptions` collisions between desktop & mobile banners.
 * - Enforces CSS containment and intrinsic dimension reservation so layout never shifts.
 */
export function AdsterraAd(props: AdsterraAdProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const loadedRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || loadedRef.current) return;

    // Breakpoint guard: skip script injection if container is hidden on current viewport
    if (typeof window !== "undefined") {
      const cls = props.className ?? "";
      const isHiddenOnMobile = cls.includes("hidden md:") || cls.includes("hidden lg:");
      const isHiddenOnDesktop = cls.includes("md:hidden") || cls.includes("lg:hidden");
      if (isHiddenOnMobile && window.innerWidth < 768) return;
      if (isHiddenOnDesktop && window.innerWidth >= 768) return;
    }

    const injectAd = () => {
      loadedRef.current = true;
      if (props.format === "banner") {
        const optionsScript = document.createElement("script");
        optionsScript.textContent = `atOptions = { 'key': '${props.atKey}', 'format': 'iframe', 'height': ${props.height}, 'width': ${props.width}, 'params': {} };`;
        el.appendChild(optionsScript);

        const invokeScript = document.createElement("script");
        invokeScript.src = `https://www.highrevenueformat.com/${props.atKey}/invoke.js`;
        el.appendChild(invokeScript);
      } else {
        const nativeDiv = document.createElement("div");
        nativeDiv.id = props.containerId;
        el.appendChild(nativeDiv);

        const invokeScript = document.createElement("script");
        invokeScript.async = true;
        invokeScript.setAttribute("data-cfasync", "false");
        invokeScript.src = props.scriptSrc;
        el.appendChild(invokeScript);
      }
    };

    if (props.eager) {
      injectAd();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !loadedRef.current) {
          observer.disconnect();
          injectAd();
        }
      },
      { rootMargin: "400px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [props]);

  const isBanner = props.format === "banner";
  const reservedHeight = isBanner ? props.height : 280;
  const reservedWidth = isBanner ? props.width : undefined;

  return (
    <div
      ref={containerRef}
      className={`adsterra-slot flex justify-center items-center overflow-hidden [content-visibility:auto] ${props.className ?? ""}`}
      style={{
        minHeight: `${reservedHeight}px`,
        height: isBanner ? `${reservedHeight}px` : "auto",
        width: reservedWidth ? "100%" : undefined,
        maxWidth: reservedWidth ? `${reservedWidth}px` : "100%",
        contain: isBanner ? "strict" : "layout paint",
        containIntrinsicSize: `${reservedWidth || 320}px ${reservedHeight}px`,
      }}
    />
  );
}

