"use client";

import { FormEvent, useState } from "react";
import {
    MessageCircle,
    Lightbulb,
    ShieldCheck,
    Mail,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ContactUsPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const [status, setStatus] = useState<
        "idle" | "sending" | "success" | "error"
    >("idle");

    const [feedback, setFeedback] = useState("");

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setStatus("sending");
        setFeedback("");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to send your message right now.");
            }

            setStatus("success");
            setFeedback("Your message has been sent. We review every inquiry and will respond within 24–48 hours.");
            setFormData({ name: "", email: "", message: "" });
        } catch (error) {
            setStatus("error");
            setFeedback(error instanceof Error ? error.message : "Something went wrong.");
        }
    };

    return (
        <main className="flex-1 bg-[#fff5f6] px-6 py-24 sm:py-28">
            <div className="mx-auto max-w-6xl">
                <Breadcrumbs items={[{ label: "Contact Us" }]} className="mb-8" />

                <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
                    {/* LEFT CONTENT */}
                    <article className="rounded-2xl border border-[#fecdd3] bg-white p-6 sm:p-10">
                        <header>
                            <p className="inline-flex items-center gap-2 text-xs font-medium text-[#be185d]">
                                <span className="h-3 w-0.5 bg-[#be185d]" aria-hidden="true" />
                                Contact FLAMES Calculator
                            </p>

                            <h1 className="mt-3 font-serif-display text-3xl font-medium leading-[1.1] tracking-[-0.02em] text-[#260917] sm:text-4xl">
                                Contact our team for support, feedback, and suggestions
                            </h1>

                            <p className="mt-5 max-w-3xl text-base leading-relaxed text-[#6d283d]">
                                Whether you have a question about using the FLAMES Calculator, found a bug, or want to suggest a new tool, every message sent through this page is reviewed directly by our editorial and engineering team.
                            </p>
                        </header>

                        <section className="mt-8 space-y-4">
                            <div className="flex gap-4 rounded-xl border border-[#fecdd3] bg-[#fff1f2] p-5">
                                <MessageCircle className="mt-0.5 shrink-0 text-[#be185d]" size={20} strokeWidth={1.5} />
                                <div>
                                    <h2 className="text-base font-medium text-[#260917]">
                                        Direct editorial &amp; support inquiries
                                    </h2>
                                    <p className="mt-1 text-sm leading-relaxed text-[#6d283d]">
                                        Reach our editorial and technical team directly:
                                    </p>
                                    <div className="mt-2.5 flex flex-wrap gap-4 text-sm font-medium">
                                        <a href="mailto:biosstyle909@gmail.com" className="inline-flex items-center gap-1.5 text-[#be185d] hover:underline">
                                            <Mail size={14} strokeWidth={1.5} /> biosstyle909@gmail.com
                                        </a>
                                    </div>
                                    <p className="mt-2 font-mono text-xs text-[#883d52]">
                                        FLAMES Calculator Team · Response SLA: 24–48 hours
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4 rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-5">
                                <Lightbulb className="mt-0.5 shrink-0 text-[#b45309]" size={20} strokeWidth={1.5} />
                                <div>
                                    <h2 className="text-base font-medium text-[#260917]">
                                        Ideas &amp; feature requests
                                    </h2>
                                    <p className="mt-1 text-sm leading-relaxed text-[#6d283d]">
                                        Have an idea for a new compatibility calculator, design improvement, or guide? Your suggestions help shape future updates.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4 rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-5">
                                <ShieldCheck className="mt-0.5 shrink-0 text-[#16a34a]" size={20} strokeWidth={1.5} />
                                <div>
                                    <h2 className="text-base font-medium text-[#260917]">
                                        Report technical problems
                                    </h2>
                                    <p className="mt-1 text-sm leading-relaxed text-[#6d283d]">
                                        If you spot a calculation edge case or layout bug, include your browser, device, and steps to reproduce so we can investigate quickly.
                                    </p>
                                </div>
                            </div>
                        </section>

                        <section className="mt-8 rounded-xl border border-[#fecdd3] bg-[#fff5f6] p-6">
                            <h2 className="font-serif-display text-xl font-medium text-[#260917]">
                                Why contact FLAMES Calculator?
                            </h2>
                            <p className="mt-3 text-sm leading-relaxed text-[#6d283d]">
                                We welcome accessibility feedback, educational questions about the 90s FLAMES rules, partnership inquiries, and corrections. Every genuine message helps improve the tools for visitors worldwide.
                            </p>
                        </section>
                    </article>

                    {/* RIGHT COLUMN — VELVET CLARET FORM */}
                    <section className="velvet-surface rounded-2xl border border-rose-200/15 p-6 text-[#fff5f6] sm:p-10">
                        <h2 className="font-serif-display text-2xl font-medium text-white">
                            Send us a message
                        </h2>

                        <p className="mt-2 text-sm leading-relaxed text-[#fecdd3]/80">
                            Complete the form below and we&apos;ll reply within 24–48 hours.
                        </p>

                        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-[#fecdd3]" htmlFor="name">
                                    Your name
                                </label>
                                <Input
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                                    placeholder="Your name"
                                    className="h-11 rounded-lg border-rose-200/20 bg-[#340e21] text-white placeholder:text-[#fda4af]/55 focus-visible:border-[#fb7185] focus-visible:ring-2 focus-visible:ring-[#fb7185]/25"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-[#fecdd3]" htmlFor="email">
                                    Email address
                                </label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                                    placeholder="you@example.com"
                                    className="h-11 rounded-lg border-rose-200/20 bg-[#340e21] text-white placeholder:text-[#fda4af]/55 focus-visible:border-[#fb7185] focus-visible:ring-2 focus-visible:ring-[#fb7185]/25"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-[#fecdd3]" htmlFor="message">
                                    Your message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={6}
                                    value={formData.message}
                                    onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                                    placeholder="Tell us how we can help..."
                                    className="min-h-[160px] w-full rounded-lg border border-rose-200/20 bg-[#340e21] px-3 py-2.5 text-sm text-white placeholder:text-[#fda4af]/55 focus-visible:border-[#fb7185] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fb7185]/25"
                                    required
                                />
                            </div>

                            <Button
                                type="submit"
                                disabled={status === "sending"}
                                className="h-11 w-full cursor-pointer rounded-lg bg-[#be185d] text-sm font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] transition-colors duration-150 hover:bg-[#9f1239]"
                            >
                                {status === "sending" ? "Sending message..." : "Send message"}
                            </Button>

                            {feedback && (
                                <p className={`text-sm leading-relaxed ${status === "success" ? "text-[#34d399]" : "text-[#fda4af]"}`}>
                                    {feedback}
                                </p>
                            )}
                        </form>

                        <section className="mt-10 border-t border-rose-200/15 pt-8">
                            <h2 className="font-serif-display text-xl font-medium text-white">
                                Frequently asked questions
                            </h2>

                            <div className="mt-5 space-y-5">
                                <div>
                                    <h3 className="text-sm font-medium text-white">
                                        Do you respond to every message?
                                    </h3>
                                    <p className="mt-1 text-xs leading-relaxed text-[#fecdd3]/80">
                                        Yes. Most genuine inquiries receive a reply within one to two business days.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-sm font-medium text-white">
                                        Can I report bugs or technical issues?
                                    </h3>
                                    <p className="mt-1 text-xs leading-relaxed text-[#fecdd3]/80">
                                        Please include your browser, device, and the names or steps that triggered the issue so we can reproduce it quickly.
                                    </p>
                                </div>
                                <div>
                                    <h3 className="text-sm font-medium text-white">
                                        Do you accept partnership inquiries?
                                    </h3>
                                    <p className="mt-1 text-xs leading-relaxed text-[#fecdd3]/80">
                                        Yes, send your proposal through the form above or email our editorial team directly.
                                    </p>
                                </div>
                            </div>
                        </section>
                    </section>
                </div>
            </div>
        </main>
    );
}
