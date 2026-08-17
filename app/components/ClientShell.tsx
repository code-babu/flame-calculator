"use client";

import { ReactLenis } from "lenis/react";
import { Toaster } from "sonner";

export const ClientShell = ({ children }: { children: React.ReactNode }) => {
    return (
        <ReactLenis root options={{ lerp: 0.09, smoothWheel: true }}>
            <Toaster position="top-center" richColors />
            {children}
        </ReactLenis>
    );
};
