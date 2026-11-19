export function runEzoic(fn: () => void) {
    if (typeof window === "undefined") return;
    window.ezstandalone = window.ezstandalone || ({} as NonNullable<Window["ezstandalone"]>);
    window.ezstandalone.cmd = window.ezstandalone.cmd || [];
    window.ezstandalone.cmd.push(fn);
}
