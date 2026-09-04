"use client";

import { Toaster } from "sonner";

export const ClientShell = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <Toaster position="top-center" richColors />
            {children}
        </>
    );
};
