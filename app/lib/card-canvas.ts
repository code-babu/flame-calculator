import type { FlamesResult } from "@/lib/flames";

export type CardTheme = "neon" | "receipt" | "polaroid";
export type CardRatio = "story" | "square";

export interface CardOptions {
    name1: string;
    name2: string;
    result: FlamesResult;
    theme: CardTheme;
    ratio: CardRatio;
    tagline?: string;
}

export const THEME_CONFIGS: Record<
    CardTheme,
    { label: string; description: string; previewColor: string; icon: string }
> = {
    neon: {
        label: "Neon Sunset",
        description: "Cyberpunk glassmorphism with glowing aura & gradient ring",
        previewColor: "from-pink-500 via-purple-600 to-indigo-900",
        icon: "🌌",
    },
    receipt: {
        label: "Love Receipt",
        description: "Viral Y2K thermal receipt with barcode & itemized chemistry",
        previewColor: "from-slate-100 to-slate-200",
        icon: "🧾",
    },
    polaroid: {
        label: "Vintage Polaroid",
        description: "90s instant photo frame with taped corners & handwritten script",
        previewColor: "from-amber-100 to-rose-100",
        icon: "📸",
    },
};

/**
 * Helper to draw a rounded rectangle
 */
function roundRect(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number
) {
    if (w < 2 * r) r = w / 2;
    if (h < 2 * r) r = h / 2;
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}

/**
 * Helper to draw a simulated barcode
 */
function drawBarcode(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    color: string
) {
    ctx.fillStyle = color;
    let currX = x;
    const endX = x + w;
    let toggle = true;

    while (currX < endX) {
        const barWidth = Math.floor(Math.random() * 6) + 2;
        if (toggle && currX + barWidth <= endX) {
            ctx.fillRect(currX, y, barWidth, h);
        }
        currX += barWidth + (Math.floor(Math.random() * 4) + 2);
        toggle = !toggle;
    }
}

/**
 * Render Theme 1: Neon Sunset (Glassmorphism & Glowing Ring)
 */
function renderNeonTheme(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    options: CardOptions
) {
    const { name1, name2, result, tagline } = options;

    // 1. Background Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, "#0f0728");
    bgGrad.addColorStop(0.3, "#2a0845");
    bgGrad.addColorStop(0.65, "#64144e");
    bgGrad.addColorStop(1, "#110926");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Glowing orbs in background
    const orb1 = ctx.createRadialGradient(w * 0.2, h * 0.25, 10, w * 0.2, h * 0.25, 450);
    orb1.addColorStop(0, "rgba(255, 46, 147, 0.45)");
    orb1.addColorStop(1, "rgba(255, 46, 147, 0)");
    ctx.fillStyle = orb1;
    ctx.fillRect(0, 0, w, h);

    const orb2 = ctx.createRadialGradient(w * 0.8, h * 0.75, 10, w * 0.8, h * 0.75, 500);
    orb2.addColorStop(0, "rgba(147, 51, 234, 0.4)");
    orb2.addColorStop(1, "rgba(147, 51, 234, 0)");
    ctx.fillStyle = orb2;
    ctx.fillRect(0, 0, w, h);

    // 2. Central Glass Card
    const cardPad = w * 0.08;
    const cardW = w - cardPad * 2;
    const cardY = h * 0.12;
    const cardH = h * 0.76;

    ctx.save();
    roundRect(ctx, cardPad, cardY, cardW, cardH, 48);
    ctx.fillStyle = "rgba(255, 255, 255, 0.07)";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.2)";
    ctx.stroke();
    ctx.restore();

    // 3. Top Header / Pill
    const pillY = cardY + 60;
    ctx.save();
    roundRect(ctx, w / 2 - 200, pillY, 400, 56, 28);
    ctx.fillStyle = "rgba(255, 46, 147, 0.25)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 46, 147, 0.6)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#ffb3d9";
    ctx.font = "bold 24px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("FLAMES LOVE DESTINY", w / 2, pillY + 28);
    ctx.restore();

    // 4. Couple Names
    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 64px Poppins, sans-serif";
    const nameY = pillY + 140;
    ctx.fillText(name1, w / 2, nameY);

    ctx.fillStyle = "#ff5c9d";
    ctx.font = "bold 38px Poppins, sans-serif";
    ctx.fillText("&", w / 2, nameY + 60);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 64px Poppins, sans-serif";
    ctx.fillText(name2, w / 2, nameY + 130);

    // Ship Name Badge
    const ship = result.shipName ? `#${result.shipName}` : "";
    if (ship) {
        ctx.font = "italic 30px Poppins, sans-serif";
        ctx.fillStyle = "#fbcfe8";
        ctx.fillText(ship, w / 2, nameY + 185);
    }
    ctx.restore();

    // 5. Compatibility Score Circular Ring
    const circleCenterX = w / 2;
    const circleCenterY = nameY + (options.ratio === "story" ? 320 : 250);
    const radius = options.ratio === "story" ? 110 : 85;

    ctx.save();
    // Outer glow
    ctx.beginPath();
    ctx.arc(circleCenterX, circleCenterY, radius + 15, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 46, 147, 0.15)";
    ctx.fill();

    // Background track
    ctx.beginPath();
    ctx.arc(circleCenterX, circleCenterY, radius, 0, Math.PI * 2);
    ctx.lineWidth = 14;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.stroke();

    // Active progress arc
    const progressAngle = (result.compatibilityScore / 100) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(
        circleCenterX,
        circleCenterY,
        radius,
        -Math.PI / 2,
        -Math.PI / 2 + progressAngle
    );
    ctx.lineWidth = 14;
    ctx.lineCap = "round";
    const strokeGrad = ctx.createLinearGradient(
        circleCenterX - radius,
        circleCenterY,
        circleCenterX + radius,
        circleCenterY
    );
    strokeGrad.addColorStop(0, "#ff2e93");
    strokeGrad.addColorStop(1, "#a855f7");
    ctx.strokeStyle = strokeGrad;
    ctx.stroke();

    // Score text
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 62px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${result.compatibilityScore}%`, circleCenterX, circleCenterY - 10);

    ctx.fillStyle = "#f472b6";
    ctx.font = "600 20px Poppins, sans-serif";
    ctx.fillText("LOVE HARMONY", circleCenterX, circleCenterY + 36);
    ctx.restore();

    // 6. Big FLAMES Outcome Badge
    const badgeY = circleCenterY + radius + (options.ratio === "story" ? 80 : 60);
    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 56px Poppins, sans-serif";
    ctx.fillText(result.meaning.label.toUpperCase(), w / 2, badgeY);

    // Tagline / Summary
    ctx.fillStyle = "#cbd5e1";
    ctx.font = "24px Inter, sans-serif";
    const subText = tagline || result.meaning.short || result.meaning.summary;
    ctx.fillText(subText.slice(0, 52) + (subText.length > 52 ? "…" : ""), w / 2, badgeY + 50);
    ctx.restore();

    // 7. Footer Watermark & Branding
    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.font = "bold 26px Poppins, sans-serif";
    ctx.fillText("✨ Play at flamecalculator.in ✨", w / 2, h - 50);
    ctx.restore();
}

/**
 * Render Theme 2: Retro Love Receipt (Thermal Paper & Barcode)
 */
function renderReceiptTheme(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    options: CardOptions
) {
    const { name1, name2, result, tagline } = options;

    // 1. Soft Warm Desk Background
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#fbcfe8");
    bg.addColorStop(0.5, "#f3e8ff");
    bg.addColorStop(1, "#e0e7ff");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // 2. White Receipt Canvas with Shadow
    const recPad = w * 0.09;
    const recW = w - recPad * 2;
    const recY = h * 0.08;
    const recH = h * 0.84;

    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.15)";
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 20;
    roundRect(ctx, recPad, recY, recW, recH, 20);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.restore();

    // 3. Receipt Content
    let y = recY + 60;
    ctx.textAlign = "center";

    // Header
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 44px 'Courier New', Courier, monospace";
    ctx.fillText("*** FLAMES LOVE RECEIPT ***", w / 2, y);

    y += 40;
    ctx.font = "20px 'Courier New', Courier, monospace";
    ctx.fillStyle = "#64748b";
    ctx.fillText("STORE #2026 • CUPID TERMINAL #01", w / 2, y);

    y += 30;
    const dateStr = new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
    ctx.fillText(`DATE: ${dateStr.toUpperCase()} • TIME: FOREVER`, w / 2, y);

    // Dashed Divider
    y += 30;
    ctx.save();
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(recPad + 40, y);
    ctx.lineTo(w - recPad - 40, y);
    ctx.stroke();
    ctx.restore();

    // Couple Names & Ship
    y += 60;
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 38px 'Courier New', Courier, monospace";
    ctx.fillText(`${name1.toUpperCase()}  +  ${name2.toUpperCase()}`, w / 2, y);

    if (result.shipName) {
        y += 40;
        ctx.font = "bold 26px 'Courier New', Courier, monospace";
        ctx.fillStyle = "#ec4899";
        ctx.fillText(`SHIP NAME: #${result.shipName.toUpperCase()}`, w / 2, y);
    }

    // Dashed Divider
    y += 35;
    ctx.save();
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(recPad + 40, y);
    ctx.lineTo(w - recPad - 40, y);
    ctx.stroke();
    ctx.restore();

    // Itemized Line Items
    y += 50;
    ctx.textAlign = "left";
    const leftX = recPad + 50;
    const rightX = w - recPad - 50;

    const items = [
        { desc: "MATCH OUTCOME", val: result.meaning.label.toUpperCase() },
        { desc: "LOVE CHEMISTRY", val: `${result.compatibilityScore}%` },
        { desc: "LEFTOVER LETTERS", val: `${result.count} PTS` },
        { desc: "CUPID VERDICT", val: (result.meaning.traits[0] || "COMPATIBLE").toUpperCase() },
    ];

    ctx.font = "bold 24px 'Courier New', Courier, monospace";
    for (const item of items) {
        ctx.fillStyle = "#334155";
        ctx.fillText(item.desc, leftX, y);
        ctx.textAlign = "right";
        ctx.fillStyle = item.desc === "MATCH OUTCOME" ? "#db2777" : "#0f172a";
        ctx.fillText(item.val, rightX, y);
        ctx.textAlign = "left";
        y += 50;
    }

    // Double Total Line
    y += 10;
    ctx.save();
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(leftX, y);
    ctx.lineTo(rightX, y);
    ctx.stroke();
    ctx.restore();

    y += 45;
    ctx.font = "bold 32px 'Courier New', Courier, monospace";
    ctx.fillStyle = "#0f172a";
    ctx.fillText("TOTAL DESTINY", leftX, y);
    ctx.textAlign = "right";
    ctx.fillStyle = "#db2777";
    ctx.fillText("100% SOULMATCH", rightX, y);

    // Tagline / Love Note
    y += 55;
    ctx.textAlign = "center";
    ctx.font = "italic 22px 'Courier New', Courier, monospace";
    ctx.fillStyle = "#475569";
    const note = tagline || result.meaning.short || result.meaning.summary;
    ctx.fillText(`"${note.slice(0, 48)}"`, w / 2, y);

    // Barcode Area
    y = recY + recH - 150;
    drawBarcode(ctx, w / 2 - 220, y, 440, 60, "#0f172a");

    y += 85;
    ctx.font = "bold 20px 'Courier New', Courier, monospace";
    ctx.fillStyle = "#64748b";
    ctx.fillText("WWW.FLAMECALCULATOR.IN", w / 2, y);
}

/**
 * Render Theme 3: Vintage Polaroid
 */
function renderPolaroidTheme(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    options: CardOptions
) {
    const { name1, name2, result, tagline } = options;

    // 1. Soft Rose-Gold Aesthetic Background
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#ffe4e6");
    bg.addColorStop(0.5, "#fed7aa");
    bg.addColorStop(1, "#fbcfe8");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // 2. White Polaroid Frame
    const framePad = w * 0.08;
    const frameW = w - framePad * 2;
    const frameY = h * 0.08;
    const frameH = h * 0.84;

    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.18)";
    ctx.shadowBlur = 45;
    ctx.shadowOffsetY = 22;
    roundRect(ctx, framePad, frameY, frameW, frameH, 16);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.restore();

    // Corner Tapes (Aesthetic stickers)
    ctx.save();
    ctx.fillStyle = "rgba(251, 191, 36, 0.65)";
    ctx.fillRect(framePad - 15, frameY - 10, 110, 36);
    ctx.fillRect(w - framePad - 95, frameY - 10, 110, 36);
    ctx.restore();

    // 3. Inner Photo Box
    const photoPad = framePad + 36;
    const photoW = w - photoPad * 2;
    const photoY = frameY + 36;
    const photoH = options.ratio === "story" ? frameH * 0.62 : frameH * 0.58;

    const photoGrad = ctx.createLinearGradient(photoPad, photoY, photoPad + photoW, photoY + photoH);
    photoGrad.addColorStop(0, "#ff4b91");
    photoGrad.addColorStop(0.5, "#9333ea");
    photoGrad.addColorStop(1, "#4f46e5");

    ctx.save();
    roundRect(ctx, photoPad, photoY, photoW, photoH, 12);
    ctx.fillStyle = photoGrad;
    ctx.fill();

    // Sparkle / Hearts inside photo
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.font = "bold 48px Poppins, sans-serif";
    ctx.fillText("✨ FLAMES MATCH ✨", w / 2, photoY + 90);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 58px Poppins, sans-serif";
    ctx.fillText(name1, w / 2, photoY + 190);

    ctx.fillStyle = "#fbcfe8";
    ctx.font = "bold 36px Poppins, sans-serif";
    ctx.fillText("❤️ + ❤️", w / 2, photoY + 245);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 58px Poppins, sans-serif";
    ctx.fillText(name2, w / 2, photoY + 315);

    // Score inside Photo
    ctx.fillStyle = "#fef08a";
    ctx.font = "bold 72px Poppins, sans-serif";
    ctx.fillText(`${result.compatibilityScore}%`, w / 2, photoY + 410);

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 26px Poppins, sans-serif";
    ctx.fillText("COMPATIBILITY SCORE", w / 2, photoY + 455);
    ctx.restore();

    // 4. Polaroid Bottom Caption (Handwritten feel)
    const captionY = photoY + photoH + 70;
    ctx.textAlign = "center";

    ctx.fillStyle = "#e11d48";
    ctx.font = "bold 48px 'Caveat', 'Brush Script MT', cursive, sans-serif";
    ctx.fillText(`“${result.meaning.label}”`, w / 2, captionY);

    ctx.fillStyle = "#334155";
    ctx.font = "24px Inter, sans-serif";
    const quote = tagline || result.meaning.short || result.meaning.summary;
    ctx.fillText(quote.slice(0, 50), w / 2, captionY + 55);

    if (result.shipName) {
        ctx.fillStyle = "#7c3aed";
        ctx.font = "bold 26px Poppins, sans-serif";
        ctx.fillText(`#${result.shipName}`, w / 2, captionY + 105);
    }

    // 5. Watermark
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 22px Poppins, sans-serif";
    ctx.fillText("flamecalculator.in", w / 2, frameY + frameH - 35);
}

/**
 * Main function to render a story card onto an HTML5 Canvas.
 */
export async function renderStoryCardToCanvas(
    canvas: HTMLCanvasElement,
    options: CardOptions
): Promise<void> {
    const isStory = options.ratio === "story";
    const width = 1080;
    const height = isStory ? 1920 : 1080;

    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Could not acquire 2D canvas context");

    ctx.clearRect(0, 0, width, height);

    if (options.theme === "neon") {
        renderNeonTheme(ctx, width, height, options);
    } else if (options.theme === "receipt") {
        renderReceiptTheme(ctx, width, height, options);
    } else {
        renderPolaroidTheme(ctx, width, height, options);
    }
}

/**
 * Converts a Canvas to a high-resolution PNG Blob.
 */
export function exportCardAsBlob(canvas: HTMLCanvasElement): Promise<Blob> {
    return new Promise((resolve, reject) => {
        canvas.toBlob((blob) => {
            if (blob) resolve(blob);
            else reject(new Error("Failed to generate image blob from canvas"));
        }, "image/png");
    });
}
