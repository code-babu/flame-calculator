/**
 * Web Audio API synthesizer for lightweight, zero-dependency romantic sound effects.
 * No external audio files are downloaded; sounds are synthesized on the fly.
 */

class SoundManager {
    private ctx: AudioContext | null = null;
    private enabled: boolean = true;

    constructor() {
        if (typeof window !== "undefined") {
            const saved = localStorage.getItem("flames_sound_enabled");
            if (saved !== null) {
                this.enabled = saved === "true";
            }
        }
    }

    private getContext(): AudioContext | null {
        if (typeof window === "undefined") return null;

        if (!this.ctx) {
            const AudioCtx =
                window.AudioContext ||
                (window as unknown as { webkitAudioContext: typeof AudioContext })
                    .webkitAudioContext;
            if (AudioCtx) {
                this.ctx = new AudioCtx();
            }
        }

        if (this.ctx && this.ctx.state === "suspended") {
            this.ctx.resume().catch(() => {});
        }

        return this.ctx;
    }

    public isEnabled(): boolean {
        return this.enabled;
    }

    public setEnabled(val: boolean): void {
        this.enabled = val;
        if (typeof window !== "undefined") {
            localStorage.setItem("flames_sound_enabled", String(val));
        }
    }

    public toggle(): boolean {
        this.setEnabled(!this.enabled);
        return this.enabled;
    }

    /**
     * Soft pleasant pop sound for button clicks or letter cancellations
     */
    public playPop(): void {
        if (!this.enabled) return;
        const ctx = this.getContext();
        if (!ctx) return;

        try {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = "sine";
            const now = ctx.currentTime;

            osc.frequency.setValueAtTime(440, now);
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.08);

            gain.gain.setValueAtTime(0.12, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + 0.08);
        } catch {
            // Gracefully ignore audio synthesis errors
        }
    }

    /**
     * Soft romantic chord chime when calculation completes
     */
    public playRomanticChime(): void {
        if (!this.enabled) return;
        const ctx = this.getContext();
        if (!ctx) return;

        try {
            // E Major 9 chord frequencies for an ethereal, romantic feel
            const frequencies = [329.63, 415.3, 493.88, 659.25, 987.77];
            const now = ctx.currentTime;

            frequencies.forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();

                osc.type = "triangle";
                osc.frequency.setValueAtTime(freq, now + idx * 0.06);

                gain.gain.setValueAtTime(0, now + idx * 0.06);
                gain.gain.linearRampToValueAtTime(0.08, now + idx * 0.06 + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.06 + 0.8);

                osc.connect(gain);
                gain.connect(ctx.destination);

                osc.start(now + idx * 0.06);
                osc.stop(now + idx * 0.06 + 0.85);
            });
        } catch {
            // Gracefully ignore audio synthesis errors
        }
    }

    /**
     * Playful celebration fanfare for soulmates / love / marriage matches
     */
    public playCelebration(): void {
        if (!this.enabled) return;
        const ctx = this.getContext();
        if (!ctx) return;

        try {
            const notes = [523.25, 659.25, 783.99, 1046.5]; // C - E - G - High C
            const now = ctx.currentTime;

            notes.forEach((note, i) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();

                osc.type = "sine";
                osc.frequency.setValueAtTime(note, now + i * 0.1);

                gain.gain.setValueAtTime(0, now + i * 0.1);
                gain.gain.linearRampToValueAtTime(0.1, now + i * 0.1 + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.6);

                osc.connect(gain);
                gain.connect(ctx.destination);

                osc.start(now + i * 0.1);
                osc.stop(now + i * 0.1 + 0.65);
            });
        } catch {
            // Gracefully ignore audio synthesis errors
        }
    }

    /**
     * Tactile ballpoint pen scratch sound effect on notebook paper.
     * Uses bandpass-filtered noise burst with sharp envelope.
     */
    public playPenScratch(): void {
        if (!this.enabled) return;
        const ctx = this.getContext();
        if (!ctx) return;

        try {
            const bufferSize = Math.floor(ctx.sampleRate * 0.08); // 80ms
            const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const data = buffer.getChannelData(0);

            for (let i = 0; i < bufferSize; i++) {
                data[i] = Math.random() * 2 - 1;
            }

            const noise = ctx.createBufferSource();
            noise.buffer = buffer;

            const filter = ctx.createBiquadFilter();
            filter.type = "bandpass";
            filter.frequency.setValueAtTime(2400, ctx.currentTime);
            filter.Q.setValueAtTime(3.5, ctx.currentTime);

            const gain = ctx.createGain();
            const now = ctx.currentTime;
            gain.gain.setValueAtTime(0.08, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

            noise.connect(filter);
            filter.connect(gain);
            gain.connect(ctx.destination);

            noise.start(now);
            noise.stop(now + 0.08);
        } catch {
            // Gracefully ignore
        }
    }

    /**
     * Tactile pen circle & victory sound when circling the winning letter.
     */
    public playPenCircle(): void {
        if (!this.enabled) return;
        const ctx = this.getContext();
        if (!ctx) return;

        try {
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = "sine";
            osc.frequency.setValueAtTime(587.33, now); // D5
            osc.frequency.exponentialRampToValueAtTime(880, now + 0.2); // A5

            gain.gain.setValueAtTime(0, now);
            gain.gain.linearRampToValueAtTime(0.12, now + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(now);
            osc.stop(now + 0.35);

            // Trigger scratch alongside the chime
            this.playPenScratch();
        } catch {
            // Gracefully ignore
        }
    }
}

export const soundManager = new SoundManager();
