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
   *  Use for highest-value slots (first visible ad, above-fold). */
  eager?: boolean;
};

/**
 * Adsterra ad component with eager or lazy loading.
 * Lazy: IntersectionObserver with 600px rootMargin for early prefetch.
 * Eager: injects scripts on mount — zero scroll dependency.
 * ponytail: no popunders/social-bar/smartlink — banners + native only
 */
export function AdsterraAd(props: AdsterraAdProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const loadedRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || loadedRef.current) return;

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

    // ponytail: eager = mount immediately, lazy = 600px rootMargin (was 200px)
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
      { rootMargin: "600px" } // 600px prefetch window — 3x more runway for Adsterra's fetch chain
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [props]);

  return (
    <div
      ref={containerRef}
      className={`adsterra-slot flex justify-center items-center overflow-hidden ${props.className ?? ""}`}
      style={{
        minHeight: props.format === "banner" ? props.height : 250,
        maxWidth: "100%",
      }}
    />
  );
}

