"use client";

import { FormEvent, useState } from "react";
import {
    MessageCircle,
    Sparkles,
    Lightbulb,
    ShieldCheck,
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

    const handleSubmit = async (
        event: FormEvent<HTMLFormElement>
    ) => {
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
                throw new Error(
                    data.error ||
                    "Unable to send your message right now."
                );
            }

            setStatus("success");

            setFeedback(
                "Thanks! Your message has been sent successfully. We appreciate your feedback and will respond as soon as possible."
            );

            setFormData({
                name: "",
                email: "",
                message: "",
            });
        } catch (error) {
            setStatus("error");

            setFeedback(
                error instanceof Error
                    ? error.message
                    : "Something went wrong."
            );
        }
    };

    return (
        <main className="flex-1 bg-[radial-gradient(circle_at_top,_rgba(244,114,182,0.14),_transparent_45%)] px-5 py-24 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">

                {/* Breadcrumb */}
                <Breadcrumbs items={[{ label: "Contact Us" }]} className="mb-10" />

                <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">

                    {/* LEFT CONTENT */}

                    <article className="rounded-[2rem] border border-slate-200 bg-white/80 p-8 shadow-[0_20px_80px_-24px_rgba(15,23,42,0.2)] backdrop-blur sm:p-10">

                        <header>

                            <div className="inline-flex items-center gap-2 rounded-full border border-pink-100 bg-pink-50 px-3 py-1 text-sm font-medium text-pink-600">
                                <Sparkles size={16} />
                                Contact Flames Calculator
                            </div>

                            <h1 className="mt-5 font-poppins text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                                Contact the Flames Calculator Team for Support,
                                Feedback, Questions & Suggestions
                            </h1>

                            <p className="mt-6 max-w-3xl font-inter text-base leading-8 text-slate-600">
                                Welcome to the official Contact Us page of
                                Flames Calculator. Whether you have a question
                                about using our FLAMES Calculator, discovered a
                                bug, want to suggest a new feature, or simply
                                wish to share your experience, we&apos;d love to hear
                                from you. Every message received through this
                                page is reviewed carefully by our team because
                                user feedback plays an important role in helping
                                us improve the website, introduce useful
                                features, and create a better experience for
                                everyone.
                            </p>

                            <p className="mt-5 max-w-3xl font-inter text-base leading-8 text-slate-600">
                                Our goal is to provide one of the most accurate,
                                easy-to-use, and enjoyable FLAMES Calculator
                                experiences on the web. If something isn&apos;t
                                working correctly, you&apos;ve found incorrect
                                information, or you have ideas that could make
                                the website even better, please let us know.
                                Every genuine suggestion helps us continue
                                improving the platform for visitors around the
                                world.
                            </p>

                        </header>

                        {/* Contact Highlights */}

                        <section className="mt-10 space-y-5">

                            <div className="flex gap-4 rounded-2xl border border-pink-200 bg-gradient-to-r from-pink-50 to-rose-50/50 p-5 shadow-xs">
                                <MessageCircle
                                    className="mt-1 text-pink-600 shrink-0"
                                    size={22}
                                />
                                <div>
                                    <h2 className="font-poppins text-lg font-semibold text-slate-900">
                                        Direct Editorial &amp; Support Inquiries
                                    </h2>
                                    <p className="mt-1 leading-7 text-slate-700 text-sm">
                                        You can reach our editorial and technical team directly at:
                                    </p>
                                    <div className="mt-2 flex flex-wrap gap-4 text-sm font-semibold">
                                        <a href="mailto:contact@flamecalculator.in" className="inline-flex items-center gap-1.5 text-pink-600 hover:underline">
                                            ✉️ contact@flamecalculator.in
                                        </a>
                                        <a href="mailto:support@flamecalculator.in" className="inline-flex items-center gap-1.5 text-pink-600 hover:underline">
                                            🛠️ support@flamecalculator.in
                                        </a>
                                    </div>
                                    <p className="mt-2 text-xs text-slate-500">
                                        Operating Entity: FLAMES Calculator Editorial &amp; Computational Team • Response SLA: 24–48 hours
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5">

                                <Lightbulb
                                    className="mt-1 text-pink-500"
                                    size={22}
                                />

                                <div>

                                    <h2 className="font-poppins text-lg font-semibold text-slate-900">
                                        Share Ideas & Feature Requests
                                    </h2>

                                    <p className="mt-2 leading-7 text-slate-600">
                                        Have an idea that could improve Flames
                                        Calculator? We&apos;re always looking for new
                                        features, better user experiences,
                                        design improvements, and helpful tools.
                                        Your suggestions help shape future
                                        updates and make the website more useful
                                        for everyone.
                                    </p>

                                </div>

                            </div>

                            <div className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5">

                                <ShieldCheck
                                    className="mt-1 text-pink-500"
                                    size={22}
                                />

                                <div>

                                    <h2 className="font-poppins text-lg font-semibold text-slate-900">
                                        Report Technical Problems
                                    </h2>

                                    <p className="mt-2 leading-7 text-slate-600">
                                        If you&apos;ve encountered an error while
                                        using our FLAMES Calculator, noticed a
                                        page that isn&apos;t working correctly, or
                                        found inaccurate information, please
                                        describe the issue in as much detail as
                                        possible. Including your browser, device,
                                        and what happened before the problem
                                        occurred helps us investigate much
                                        faster.
                                    </p>

                                </div>

                            </div>

                            <div className="flex gap-4 rounded-2xl border border-slate-200 bg-slate-50/80 p-5">

                                <MessageCircle
                                    className="mt-1 text-pink-500"
                                    size={22}
                                />

                                <div>

                                    <h2 className="font-poppins text-lg font-semibold text-slate-900">
                                        Fast Response Time
                                    </h2>

                                    <p className="mt-2 leading-7 text-slate-600">
                                        We typically respond to genuine
                                        inquiries within <strong>24 to 48
                                            hours</strong>. While response times may
                                        occasionally vary depending on message
                                        volume, we do our best to answer every
                                        legitimate question as quickly as
                                        possible.
                                    </p>

                                </div>

                            </div>

                        </section>

                        {/* Why Contact Us */}

                        <section className="mt-12 rounded-3xl border border-pink-100 bg-gradient-to-br from-pink-50 to-white p-8">

                            <h2 className="font-poppins text-2xl font-semibold text-slate-900">
                                Why Contact Flames Calculator?
                            </h2>

                            <p className="mt-5 leading-8 text-slate-600">
                                Our website continues to improve because of the
                                valuable feedback we receive from users every
                                day. Whether you&apos;re using our FLAMES Calculator
                                for entertainment, sharing it with friends, or
                                simply exploring relationship compatibility for
                                fun, your opinions help us understand what works
                                well and what can be improved.
                            </p>

                            <p className="mt-5 leading-8 text-slate-600">
                                We also welcome partnership inquiries, content
                                suggestions, accessibility feedback, educational
                                questions about the FLAMES game, and general
                                comments regarding the overall experience. Every
                                genuine message contributes to making Flames
                                Calculator a better resource for thousands of
                                visitors worldwide.
                            </p>

                        </section>

                    </article>

                    {/* RIGHT COLUMN */}

                    <section className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white shadow-[0_20px_80px_-24px_rgba(15,23,42,0.45)] sm:p-10">

                        <h2 className="font-poppins text-2xl font-semibold">
                            Send Us Your Message
                        </h2>

                        <p className="mt-3 text-sm leading-7 text-slate-300">
                            Complete the contact form below with your name,
                            email address, and message. Whether you&apos;re reporting
                            an issue, asking a question, or sharing feedback,
                            we&apos;ll review your inquiry and respond as soon as
                            possible.
                        </p>

                        <form
                            className="mt-8 space-y-5"
                            onSubmit={handleSubmit}
                        >                            <div>
                                <label
                                    className="mb-2 block text-sm font-medium text-slate-200"
                                    htmlFor="name"
                                >
                                    Your Name
                                </label>

                                <Input
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={(event) =>
                                        setFormData({
                                            ...formData,
                                            name: event.target.value,
                                        })
                                    }
                                    placeholder="John Doe"
                                    className="border-slate-700 bg-slate-900 text-white placeholder:text-slate-400"
                                    required
                                />
                            </div>

                            <div>
                                <label
                                    className="mb-2 block text-sm font-medium text-slate-200"
                                    htmlFor="email"
                                >
                                    Email Address
                                </label>

                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={(event) =>
                                        setFormData({
                                            ...formData,
                                            email: event.target.value,
                                        })
                                    }
                                    placeholder="you@example.com"
                                    className="border-slate-700 bg-slate-900 text-white placeholder:text-slate-400"
                                    required
                                />
                            </div>

                            <div>
                                <label
                                    className="mb-2 block text-sm font-medium text-slate-200"
                                    htmlFor="message"
                                >
                                    Your Message
                                </label>

                                <textarea
                                    id="message"
                                    name="message"
                                    rows={7}
                                    value={formData.message}
                                    onChange={(event) =>
                                        setFormData({
                                            ...formData,
                                            message: event.target.value,
                                        })
                                    }
                                    placeholder="Tell us how we can help you..."
                                    className="min-h-[180px] w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-3 text-base text-white shadow-sm transition-colors placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-pink-500 md:text-sm"
                                    required
                                />
                            </div>

                            <Button
                                type="submit"
                                disabled={status === "sending"}
                                className="w-full rounded-full bg-gradient-to-r from-pink-500 to-purple-500 px-5 py-6 font-poppins font-medium text-white shadow-md transition-transform hover:scale-[1.01]"
                            >
                                {status === "sending"
                                    ? "Sending Message..."
                                    : "Send Message"}
                            </Button>

                            {feedback && (
                                <p
                                    className={`text-sm leading-7 ${status === "success"
                                        ? "text-emerald-400"
                                        : "text-rose-300"
                                        }`}
                                >
                                    {feedback}
                                </p>
                            )}
                        </form>

                        {/* FAQ */}

                        <section className="mt-12 border-t border-slate-800 pt-10">

                            <h2 className="font-poppins text-2xl font-semibold">
                                Frequently Asked Questions
                            </h2>

                            <div className="mt-8 space-y-8">

                                <div>

                                    <h3 className="font-semibold text-white">
                                        Do you respond to every message?
                                    </h3>

                                    <p className="mt-2 text-sm leading-7 text-slate-300">
                                        Yes. We do our best to respond to every
                                        genuine inquiry submitted through our
                                        contact form. Most responses are sent
                                        within one to two business days.
                                    </p>

                                </div>

                                <div>

                                    <h3 className="font-semibold text-white">
                                        Can I report bugs or technical issues?
                                    </h3>

                                    <p className="mt-2 text-sm leading-7 text-slate-300">
                                        Absolutely. If you notice anything that
                                        isn&apos;t working properly, please include
                                        as much detail as possible, such as your
                                        browser, device, and the steps that led
                                        to the issue. This helps us identify and
                                        resolve problems much faster.
                                    </p>

                                </div>

                                <div>

                                    <h3 className="font-semibold text-white">
                                        Can I suggest new features?
                                    </h3>

                                    <p className="mt-2 text-sm leading-7 text-slate-300">
                                        Yes. We welcome ideas for new tools,
                                        design improvements, usability
                                        enhancements, and additional
                                        relationship-related features that could
                                        improve the overall experience.
                                    </p>

                                </div>

                                <div>

                                    <h3 className="font-semibold text-white">
                                        Do you accept partnerships or business
                                        inquiries?
                                    </h3>

                                    <p className="mt-2 text-sm leading-7 text-slate-300">
                                        Yes. If you are interested in
                                        collaborating with Flames Calculator,
                                        discussing partnerships, or exploring
                                        promotional opportunities, simply send
                                        us your proposal using the contact form.
                                    </p>

                                </div>

                            </div>

                        </section>

                        {/* Closing */}

                        <section className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">

                            <h2 className="font-poppins text-xl font-semibold">
                                Thank You for Contacting Us
                            </h2>

                            <p className="mt-4 text-sm leading-7 text-slate-300">
                                Every message, suggestion, and question helps us
                                improve Flames Calculator for our growing
                                community of users. Whether you are reporting a
                                bug, requesting a feature, or simply sharing
                                your thoughts, your feedback is genuinely
                                appreciated.
                            </p>

                            <p className="mt-4 text-sm leading-7 text-slate-300">
                                We are committed to providing a reliable,
                                user-friendly, and enjoyable experience for
                                everyone who visits our website. Thank you for
                                taking the time to get in touch with us—we look
                                forward to hearing from you.
                            </p>

                        </section>

                    </section>

                </div>

            </div>

        </main>
    );
}