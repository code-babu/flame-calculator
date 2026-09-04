import * as React from "react";

interface RevealProps {
    children: React.ReactNode;
    delay?: number;
    className?: string;
}

/**
 * Server-safe content wrapper ensuring 100% visibility on SSR first-byte.
 * Eliminates opacity: 0 bottlenecks that delay LCP and hide SEO text from search bots.
 */
export const Reveal = ({
    children,
    className = "",
}: RevealProps) => {
    return (
        <div className={className}>
            {children}
        </div>
    );
};