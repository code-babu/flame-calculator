"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Mail, MessageCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ContactUsPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
    const [feedback, setFeedback] = useState("");

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setStatus("sending");
        setFeedback("");

        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Unable to send your message right now.");
            }

            setStatus("success");
            setFeedback("Thanks! Your message is on its way. We will get back to you soon.");
            setFormData({ name: "", email: "", message: "" });
        } catch (error) {
            setStatus("error");
            setFeedback(error instanceof Error ? error.message : "Something went wrong.");
        }
    };

    return (
        <main className="flex-1 bg-[radial-gradient(circle_at_top,_rgba(244,114,182,0.14),_transparent_45%)] px-5 py-24 sm:px-6 lg:px-8">
            <div className="mx-auto flex max-w-6xl flex-col gap-10">
                <div className="flex items-center gap-3 text-sm text-pink-600">
                    <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-pink-200 bg-white/80 px-3 py-2 transition hover:bg-pink-50">
                        <ArrowLeft size={16} />
                        Back to home
                    </Link>
                </div>

                <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
                    <section className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-[0_20px_80px_-24px_rgba(15,23,42,0.2)] backdrop-blur sm:p-10">
                        <div className="inline-flex items-center gap-2 rounded-full border border-pink-100 bg-pink-50 px-3 py-1 text-sm font-medium text-pink-600">
                            <Sparkles size={16} />
                            Contact us
                        </div>
                        <h1 className="mt-5 font-poppins text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                            We are here for feedback, ideas, and support.
                        </h1>
                        <p className="mt-4 max-w-2xl font-inter text-base leading-8 text-slate-600">
                            Whether you want to share a feature idea, report an issue, or simply say hello, this is the fastest way to reach the team behind Flames Calculator.
                        </p>

                        <div className="mt-8 space-y-4">
                            {/* <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                                <Mail className="mt-0.5 text-pink-500" size={18} />
                                <div>
                                    <p className="font-poppins font-medium text-slate-800">Email</p>
                                    <a href="mailto:hello@flames-calculator.in" className="mt-1 block text-sm text-slate-600 hover:text-pink-600">
                                        hello@flamecalculator.in
                                    </a>
                                </div>
                            </div> */}

                            <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                                <MessageCircle className="mt-0.5 text-pink-500" size={18} />
                                <div>
                                    <p className="font-poppins font-medium text-slate-800">Response time</p>
                                    <p className="mt-1 text-sm text-slate-600">We usually reply within 24 to 48 hours.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-[0_20px_80px_-24px_rgba(15,23,42,0.45)] sm:p-10">
                        <h2 className="font-poppins text-2xl font-semibold">Send a message</h2>
                        <p className="mt-2 text-sm leading-7 text-slate-300">
                            Drop your details below and we will be in touch.
                        </p>

                        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="name">
                                    Your name
                                </label>
                                <Input
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                                    placeholder="Ava"
                                    className="border-slate-700 bg-slate-900 text-white placeholder:text-slate-400"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="email">
                                    Email address
                                </label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                                    placeholder="you@example.com"
                                    className="border-slate-700 bg-slate-900 text-white placeholder:text-slate-400"
                                    required
                                />
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-slate-200" htmlFor="message">
                                    Message
                                </label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows={6}
                                    value={formData.message}
                                    onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                                    placeholder="Tell us what is on your mind..."
                                    className="min-h-[150px] w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-base text-white shadow-sm transition-colors placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-pink-500 md:text-sm"
                                    required
                                />
                            </div>

                            <Button
                                type="submit"
                                className="w-full rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-5 font-poppins font-medium text-white shadow-md transition-transform hover:scale-[1.01]"
                                disabled={status === "sending"}
                            >
                                {status === "sending" ? "Sending..." : "Send message"}
                            </Button>

                            {feedback ? (
                                <p className={`text-sm ${status === "success" ? "text-emerald-400" : "text-rose-300"}`}>
                                    {feedback}
                                </p>
                            ) : null}
                        </form>
                    </section>
                </div>
            </div>
        </main>
    );
}
