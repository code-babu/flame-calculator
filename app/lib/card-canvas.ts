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
 * Curated romantic commentary and quotes tailored to each specific FLAMES outcome
 */
export function getRomanticCommentary(result: FlamesResult): {
    headline: string;
    quote: string;
    commentary: string;
} {
    const key = result.letter;

    switch (key) {
        case "L":
            return {
                headline: "Passionate Romantic Chemistry",
                quote: "“Written in the stars, felt in every heartbeat.”",
                commentary:
                    "An undeniable magnetic pull with butterflies in every glance. Your connection is vibrant, deeply affectionate, and unmistakably destined for romance.",
            };
        case "M":
            return {
                headline: "Destined For Lifelong Partnership",
                quote: "“Two distinct souls, one lifelong adventure.”",
                commentary:
                    "A rare alignment of shared values, mutual respect, and emotional security. Built to weather all storms and build a beautiful, enduring future together.",
            };
        case "S":
            return {
                headline:
                    result.mode === "classic"
                        ? "Protective Kinship & Loyalty"
                        : "Cosmic Soulmate Alignment",
                quote: "“Understood completely without saying a single word.”",
                commentary:
                    result.mode === "classic"
                        ? "An unbreakable platonic kinship marked by deep protection, unconditional support, and lifelong loyalty."
                        : "Two spirits connected across destiny. You share an intuitive emotional sync, natural harmony, and effortless understanding.",
            };
        case "F":
            return {
                headline: "Unshakeable Platonic Trust",
                quote: "“True friendship is the soul's chosen sanctuary.”",
                commentary:
                    "A bond forged in laughter, late-night talks, and complete trust. You can be your authentic selves without judgment or pretense.",
            };
        case "A":
            return {
                headline: "Tender Care & Warm Devotion",
                quote: "“Gentle warmth that makes everywhere feel safe.”",
                commentary:
                    "A sweet and tender closeness filled with thoughtful gestures, deep listening, and genuine mutual adoration that grows brighter over time.",
            };
        case "E":
            return {
                headline: "Fiery Dynamic & Electric Friction",
                quote: "“Sparks fly when powerful equals collide.”",
                commentary:
                    "A spicy, high-energy connection full of witty banter and spirited challenges! The line between passionate rivals and obsession is delightfully thin.",
            };
        default:
            return {
                headline: "Unique Relational Dynamic",
                quote: "“Two names, one playful destiny.”",
                commentary: result.meaning.summary,
            };
    }
}

/**
 * Helper to wrap text into multiple lines on canvas
 */
function wrapText(
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    maxWidth: number,
    lineHeight: number
): number {
    const words = text.split(" ");
    let line = "";
    let currentY = y;

    for (let n = 0; n < words.length; n++) {
        const testLine = line + words[n] + " ";
        const metrics = ctx.measureText(testLine);
        const testWidth = metrics.width;
        if (testWidth > maxWidth && n > 0) {
            ctx.fillText(line.trim(), x, currentY);
            line = words[n] + " ";
            currentY += lineHeight;
        } else {
            line = testLine;
        }
    }
    ctx.fillText(line.trim(), x, currentY);
    return currentY + lineHeight;
}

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
 * Render Theme 1: Neon Sunset (Glassmorphism, Commentary & Filled 9:16 Spacing)
 */
function renderNeonTheme(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    options: CardOptions
) {
    const { name1, name2, result, tagline } = options;
    const isStory = options.ratio === "story";
    const commentaryData = getRomanticCommentary(result);

    // 1. Background Gradient
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, "#0a041c");
    bgGrad.addColorStop(0.3, "#210738");
    bgGrad.addColorStop(0.65, "#520d3f");
    bgGrad.addColorStop(1, "#0d0520");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Glowing orbs
    const orb1 = ctx.createRadialGradient(w * 0.2, h * 0.2, 10, w * 0.2, h * 0.2, 500);
    orb1.addColorStop(0, "rgba(255, 46, 147, 0.45)");
    orb1.addColorStop(1, "rgba(255, 46, 147, 0)");
    ctx.fillStyle = orb1;
    ctx.fillRect(0, 0, w, h);

    const orb2 = ctx.createRadialGradient(w * 0.8, h * 0.8, 10, w * 0.8, h * 0.8, 550);
    orb2.addColorStop(0, "rgba(147, 51, 234, 0.4)");
    orb2.addColorStop(1, "rgba(147, 51, 234, 0)");
    ctx.fillStyle = orb2;
    ctx.fillRect(0, 0, w, h);

    // 2. Central Glass Card
    const cardPad = w * 0.07;
    const cardW = w - cardPad * 2;
    const cardY = isStory ? h * 0.06 : h * 0.08;
    const cardH = isStory ? h * 0.88 : h * 0.84;

    ctx.save();
    roundRect(ctx, cardPad, cardY, cardW, cardH, 44);
    ctx.fillStyle = "rgba(255, 255, 255, 0.08)";
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.25)";
    ctx.stroke();
    ctx.restore();

    // 3. Top Header / Pill
    let currY = cardY + (isStory ? 55 : 45);
    ctx.save();
    roundRect(ctx, w / 2 - 210, currY, 420, 52, 26);
    ctx.fillStyle = "rgba(255, 46, 147, 0.25)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 46, 147, 0.6)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#ffb3d9";
    ctx.font = "bold 22px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("✨ FLAMES RELATIONSHIP DESTINY ✨", w / 2, currY + 26);
    ctx.restore();

    // 4. Couple Names
    currY += isStory ? 105 : 90;
    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = isStory ? "bold 60px Poppins, sans-serif" : "bold 52px Poppins, sans-serif";
    ctx.fillText(name1, w / 2, currY);

    currY += isStory ? 48 : 40;
    ctx.fillStyle = "#ff5c9d";
    ctx.font = isStory ? "bold 34px Poppins, sans-serif" : "bold 28px Poppins, sans-serif";
    ctx.fillText("❤️ + ❤️", w / 2, currY);

    currY += isStory ? 55 : 45;
    ctx.fillStyle = "#ffffff";
    ctx.font = isStory ? "bold 60px Poppins, sans-serif" : "bold 52px Poppins, sans-serif";
    ctx.fillText(name2, w / 2, currY);

    if (result.shipName) {
        currY += isStory ? 44 : 35;
        ctx.font = "bold 26px Poppins, sans-serif";
        ctx.fillStyle = "#fbcfe8";
        ctx.fillText(`Ship Name: #${result.shipName}`, w / 2, currY);
    }
    ctx.restore();

    // 5. Compatibility Score Circular Ring
    currY += isStory ? 160 : 130;
    const circleCenterX = w / 2;
    const circleCenterY = currY;
    const radius = isStory ? 100 : 75;

    ctx.save();
    ctx.beginPath();
    ctx.arc(circleCenterX, circleCenterY, radius + 14, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255, 46, 147, 0.15)";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(circleCenterX, circleCenterY, radius, 0, Math.PI * 2);
    ctx.lineWidth = 14;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.15)";
    ctx.stroke();

    const progressAngle = (result.compatibilityScore / 100) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(circleCenterX, circleCenterY, radius, -Math.PI / 2, -Math.PI / 2 + progressAngle);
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

    ctx.fillStyle = "#ffffff";
    ctx.font = isStory ? "bold 58px Poppins, sans-serif" : "bold 46px Poppins, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(`${result.compatibilityScore}%`, circleCenterX, circleCenterY - 10);

    ctx.fillStyle = "#f472b6";
    ctx.font = "600 18px Poppins, sans-serif";
    ctx.fillText("LOVE HARMONY", circleCenterX, circleCenterY + 34);
    ctx.restore();

    // 6. Big FLAMES Outcome Badge
    currY += radius + (isStory ? 75 : 55);
    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = isStory ? "bold 56px Poppins, sans-serif" : "bold 44px Poppins, sans-serif";
    ctx.fillText(result.meaning.label.toUpperCase(), w / 2, currY);
    ctx.restore();

    // 7. Rich Commentary Card Box (Fills the Story space gracefully)
    if (isStory) {
        currY += 45;
        const boxPad = cardPad + 35;
        const boxW = w - boxPad * 2;
        const boxH = 290;

        ctx.save();
        roundRect(ctx, boxPad, currY, boxW, boxH, 28);
        ctx.fillStyle = "rgba(255, 255, 255, 0.07)";
        ctx.fill();
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
        ctx.stroke();

        // Quote
        ctx.textAlign = "center";
        ctx.fillStyle = "#fde047";
        ctx.font = "bold italic 26px 'Georgia', serif";
        ctx.fillText(commentaryData.quote, w / 2, currY + 45);

        // Commentary text
        ctx.fillStyle = "#e2e8f0";
        ctx.font = "22px Inter, sans-serif";
        const customText = tagline || commentaryData.commentary;
        wrapText(ctx, customText, w / 2, currY + 95, boxW - 50, 36);

        // Traits Pills
        const traitsY = currY + 230;
        const traits = result.meaning.traits.slice(0, 3);
        const traitWidth = (boxW - 40) / traits.length;

        traits.forEach((trait, i) => {
            const tx = boxPad + 20 + i * traitWidth;
            roundRect(ctx, tx, traitsY, traitWidth - 10, 42, 21);
            ctx.fillStyle = "rgba(255, 46, 147, 0.25)";
            ctx.fill();
            ctx.strokeStyle = "rgba(255, 46, 147, 0.5)";
            ctx.stroke();

            ctx.fillStyle = "#ffffff";
            ctx.font = "bold 16px Poppins, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(trait, tx + (traitWidth - 10) / 2, traitsY + 26);
        });
        ctx.restore();
    } else {
        // Square layout compact quote
        currY += 45;
        ctx.save();
        ctx.textAlign = "center";
        ctx.fillStyle = "#cbd5e1";
        ctx.font = "22px Inter, sans-serif";
        const sub = tagline || result.meaning.short;
        wrapText(ctx, `"${sub}"`, w / 2, currY, cardW - 60, 32);
        ctx.restore();
    }

    // 8. Footer Watermark & Branding
    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
    ctx.font = "bold 24px Poppins, sans-serif";
    ctx.fillText("✨ Play online at flamecalculator.in ✨", w / 2, h - (isStory ? 45 : 35));
    ctx.restore();
}

/**
 * Render Theme 2: Retro Love Receipt (Rich 9:16 thermal layout)
 */
function renderReceiptTheme(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    options: CardOptions
) {
    const { name1, name2, result, tagline } = options;
    const isStory = options.ratio === "story";
    const commentary = getRomanticCommentary(result);

    // 1. Soft Warm Desk Background
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#fbcfe8");
    bg.addColorStop(0.5, "#f3e8ff");
    bg.addColorStop(1, "#e0e7ff");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // 2. White Receipt Canvas with Shadow
    const recPad = w * 0.08;
    const recW = w - recPad * 2;
    const recY = isStory ? h * 0.05 : h * 0.07;
    const recH = isStory ? h * 0.9 : h * 0.86;

    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.16)";
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 20;
    roundRect(ctx, recPad, recY, recW, recH, 18);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.restore();

    // 3. Receipt Content
    let y = recY + (isStory ? 55 : 45);
    ctx.textAlign = "center";

    // Header
    ctx.fillStyle = "#0f172a";
    ctx.font = isStory ? "bold 44px 'Courier New', monospace" : "bold 38px 'Courier New', monospace";
    ctx.fillText("*** FLAMES LOVE RECEIPT ***", w / 2, y);

    y += isStory ? 38 : 30;
    ctx.font = "19px 'Courier New', monospace";
    ctx.fillStyle = "#64748b";
    ctx.fillText("STORE #2026 • CUPID TERMINAL #01", w / 2, y);

    y += 28;
    const dateStr = new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });
    ctx.fillText(`DATE: ${dateStr.toUpperCase()} • TIME: FOREVER`, w / 2, y);

    // Dashed Divider
    y += isStory ? 28 : 22;
    ctx.save();
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(recPad + 35, y);
    ctx.lineTo(w - recPad - 35, y);
    ctx.stroke();
    ctx.restore();

    // Couple Names & Ship
    y += isStory ? 55 : 42;
    ctx.fillStyle = "#0f172a";
    ctx.font = isStory ? "bold 40px 'Courier New', monospace" : "bold 34px 'Courier New', monospace";
    ctx.fillText(`${name1.toUpperCase()}  +  ${name2.toUpperCase()}`, w / 2, y);

    if (result.shipName) {
        y += isStory ? 36 : 28;
        ctx.font = "bold 26px 'Courier New', monospace";
        ctx.fillStyle = "#ec4899";
        ctx.fillText(`SHIP NAME: #${result.shipName.toUpperCase()}`, w / 2, y);
    }

    // Dashed Divider
    y += isStory ? 32 : 24;
    ctx.save();
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 2;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(recPad + 35, y);
    ctx.lineTo(w - recPad - 35, y);
    ctx.stroke();
    ctx.restore();

    // Itemized Line Items
    y += isStory ? 45 : 35;
    ctx.textAlign = "left";
    const leftX = recPad + 45;
    const rightX = w - recPad - 45;

    const items = [
        { desc: "MATCH OUTCOME", val: result.meaning.label.toUpperCase() },
        { desc: "LOVE CHEMISTRY", val: `${result.compatibilityScore}%` },
        { desc: "LEFTOVER LETTERS", val: `${result.count} PTS` },
        { desc: "CUPID VERDICT", val: (result.meaning.traits[0] || "COMPATIBLE").toUpperCase() },
    ];

    ctx.font = isStory ? "bold 25px 'Courier New', monospace" : "bold 22px 'Courier New', monospace";
    for (const item of items) {
        ctx.fillStyle = "#334155";
        ctx.fillText(item.desc, leftX, y);
        ctx.textAlign = "right";
        ctx.fillStyle = item.desc === "MATCH OUTCOME" ? "#db2777" : "#0f172a";
        ctx.fillText(item.val, rightX, y);
        ctx.textAlign = "left";
        y += isStory ? 48 : 38;
    }

    // Double Total Line
    y += 8;
    ctx.save();
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(leftX, y);
    ctx.lineTo(rightX, y);
    ctx.stroke();
    ctx.restore();

    y += isStory ? 44 : 36;
    ctx.font = isStory ? "bold 32px 'Courier New', monospace" : "bold 26px 'Courier New', monospace";
    ctx.fillStyle = "#0f172a";
    ctx.fillText("TOTAL DESTINY", leftX, y);
    ctx.textAlign = "right";
    ctx.fillStyle = "#db2777";
    ctx.fillText("100% SOULMATCH", rightX, y);

    // Story commentary note box
    if (isStory) {
        y += 45;
        ctx.save();
        ctx.strokeStyle = "#e2e8f0";
        ctx.lineWidth = 1.5;
        ctx.fillStyle = "#f8fafc";
        roundRect(ctx, leftX, y, rightX - leftX, 220, 16);
        ctx.fill();
        ctx.stroke();

        ctx.textAlign = "center";
        ctx.fillStyle = "#be185d";
        ctx.font = "bold 21px 'Courier New', monospace";
        ctx.fillText(`CUPID'S NOTE: ${commentary.headline.toUpperCase()}`, w / 2, y + 40);

        ctx.fillStyle = "#334155";
        ctx.font = "20px 'Courier New', monospace";
        const note = tagline || commentary.commentary;
        wrapText(ctx, note, w / 2, y + 80, rightX - leftX - 40, 30);
        ctx.restore();
    } else {
        y += 35;
        ctx.textAlign = "center";
        ctx.font = "italic 20px 'Courier New', monospace";
        ctx.fillStyle = "#475569";
        const note = tagline || result.meaning.short;
        wrapText(ctx, `"${note}"`, w / 2, y, rightX - leftX, 28);
    }

    // Barcode Area
    const barcodeY = recY + recH - (isStory ? 145 : 110);
    drawBarcode(ctx, w / 2 - 210, barcodeY, 420, isStory ? 60 : 45, "#0f172a");

    ctx.textAlign = "center";
    ctx.font = "bold 20px 'Courier New', monospace";
    ctx.fillStyle = "#64748b";
    ctx.fillText("WWW.FLAMECALCULATOR.IN", w / 2, barcodeY + (isStory ? 85 : 65));
}

/**
 * Render Theme 3: Vintage Polaroid (Rich 9:16 layout)
 */
function renderPolaroidTheme(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    options: CardOptions
) {
    const { name1, name2, result, tagline } = options;
    const isStory = options.ratio === "story";
    const commentary = getRomanticCommentary(result);

    // 1. Soft Rose-Gold Background
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#ffe4e6");
    bg.addColorStop(0.5, "#fed7aa");
    bg.addColorStop(1, "#fbcfe8");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // 2. White Polaroid Frame
    const framePad = w * 0.07;
    const frameW = w - framePad * 2;
    const frameY = isStory ? h * 0.05 : h * 0.07;
    const frameH = isStory ? h * 0.9 : h * 0.86;

    ctx.save();
    ctx.shadowColor = "rgba(0, 0, 0, 0.18)";
    ctx.shadowBlur = 45;
    ctx.shadowOffsetY = 22;
    roundRect(ctx, framePad, frameY, frameW, frameH, 18);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.restore();

    // Corner Tapes (Aesthetic stickers)
    ctx.save();
    ctx.fillStyle = "rgba(251, 191, 36, 0.7)";
    ctx.fillRect(framePad - 15, frameY - 10, 110, 36);
    ctx.fillRect(w - framePad - 95, frameY - 10, 110, 36);
    ctx.restore();

    // 3. Inner Photo Box
    const photoPad = framePad + 32;
    const photoW = w - photoPad * 2;
    const photoY = frameY + 32;
    const photoH = isStory ? frameH * 0.52 : frameH * 0.56;

    const photoGrad = ctx.createLinearGradient(photoPad, photoY, photoPad + photoW, photoY + photoH);
    photoGrad.addColorStop(0, "#ff4b91");
    photoGrad.addColorStop(0.5, "#9333ea");
    photoGrad.addColorStop(1, "#4f46e5");

    ctx.save();
    roundRect(ctx, photoPad, photoY, photoW, photoH, 14);
    ctx.fillStyle = photoGrad;
    ctx.fill();

    // Sparkle / Couple inside photo
    let py = photoY + (isStory ? 80 : 65);
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.font = "bold 40px Poppins, sans-serif";
    ctx.fillText("✨ FLAMES LOVE MATCH ✨", w / 2, py);

    py += isStory ? 85 : 65;
    ctx.fillStyle = "#ffffff";
    ctx.font = isStory ? "bold 56px Poppins, sans-serif" : "bold 48px Poppins, sans-serif";
    ctx.fillText(name1, w / 2, py);

    py += isStory ? 46 : 36;
    ctx.fillStyle = "#fbcfe8";
    ctx.font = "bold 32px Poppins, sans-serif";
    ctx.fillText("❤️ + ❤️", w / 2, py);

    py += isStory ? 54 : 44;
    ctx.fillStyle = "#ffffff";
    ctx.font = isStory ? "bold 56px Poppins, sans-serif" : "bold 48px Poppins, sans-serif";
    ctx.fillText(name2, w / 2, py);

    py += isStory ? 90 : 70;
    ctx.fillStyle = "#fef08a";
    ctx.font = isStory ? "bold 70px Poppins, sans-serif" : "bold 56px Poppins, sans-serif";
    ctx.fillText(`${result.compatibilityScore}%`, w / 2, py);

    py += 36;
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 22px Poppins, sans-serif";
    ctx.fillText("COMPATIBILITY HARMONY", w / 2, py);
    ctx.restore();

    // 4. Polaroid Bottom Caption & Commentary
    let captionY = photoY + photoH + (isStory ? 60 : 45);
    ctx.textAlign = "center";

    ctx.fillStyle = "#e11d48";
    ctx.font = isStory
        ? "bold 54px 'Caveat', cursive, sans-serif"
        : "bold 44px 'Caveat', cursive, sans-serif";
    ctx.fillText(`“${result.meaning.label}”`, w / 2, captionY);

    if (isStory) {
        captionY += 50;
        ctx.fillStyle = "#881337";
        ctx.font = "italic bold 24px 'Georgia', serif";
        ctx.fillText(commentary.quote, w / 2, captionY);

        captionY += 40;
        ctx.fillStyle = "#334155";
        ctx.font = "21px Inter, sans-serif";
        const quote = tagline || commentary.commentary;
        wrapText(ctx, quote, w / 2, captionY, frameW - 80, 32);

        if (result.shipName) {
            captionY += 105;
            ctx.fillStyle = "#7c3aed";
            ctx.font = "bold 26px Poppins, sans-serif";
            ctx.fillText(`Official Couple Tag: #${result.shipName}`, w / 2, captionY);
        }
    } else {
        captionY += 45;
        ctx.fillStyle = "#334155";
        ctx.font = "22px Inter, sans-serif";
        const quote = tagline || result.meaning.short;
        wrapText(ctx, `“${quote}”`, w / 2, captionY, frameW - 60, 30);
    }

    // 5. Watermark
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 22px Poppins, sans-serif";
    ctx.fillText("flamecalculator.in", w / 2, frameY + frameH - 30);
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

    if (typeof document !== "undefined" && document.fonts?.ready) {
        try {
            await document.fonts.ready;
        } catch {
            // Ignore font ready errors
        }
    }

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
