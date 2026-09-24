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
};

/**
 * Lazy-loaded Adsterra ad component.
 * Only injects scripts when the ad slot scrolls into view (IntersectionObserver).
 * ponytail: no popunders/social-bar/smartlink — banners + native only
 */
export function AdsterraAd(props: AdsterraAdProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const loadedRef = useRef(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !loadedRef.current) {
          loadedRef.current = true;
          observer.disconnect();

          if (props.format === "banner") {
            // Banner format: inject atOptions + invoke.js
            const optionsScript = document.createElement("script");
            optionsScript.textContent = `atOptions = { 'key': '${props.atKey}', 'format': 'iframe', 'height': ${props.height}, 'width': ${props.width}, 'params': {} };`;
            el.appendChild(optionsScript);

            const invokeScript = document.createElement("script");
            invokeScript.src = `https://www.highrevenueformat.com/${props.atKey}/invoke.js`;
            el.appendChild(invokeScript);
          } else {
            // Native format: inject invoke.js + container div
            const nativeDiv = document.createElement("div");
            nativeDiv.id = props.containerId;
            el.appendChild(nativeDiv);

            const invokeScript = document.createElement("script");
            invokeScript.async = true;
            invokeScript.setAttribute("data-cfasync", "false");
            invokeScript.src = props.scriptSrc;
            el.appendChild(invokeScript);
          }
        }
      },
      { rootMargin: "200px" } // Start loading 200px before visible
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
