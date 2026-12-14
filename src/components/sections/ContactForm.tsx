
"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";

const field =
    "mt-2 w-full rounded-lg border border-neem/20 bg-white px-4 py-3 text-neem outline-none transition focus:border-neem focus:ring-2 focus:ring-neem/20";

export default function ContactForm() {
    const [sent, setSent] = useState(false);

    const send = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Demo submission: show success without sending an actual email
        setSent(true);
        e.currentTarget.reset();
    };

    return (
        <section className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_1.3fr]">
            <div>
                <h1 className="text-4xl md:text-5xl">
                    Contact us
                </h1>

                <p className="mt-4 max-w-sm text-mitti/80">
                    Have a question about your garden? Send us a message.
                    We'd love to hear about your project.
                </p>

                <dl className="mt-10 space-y-6">
                    <div>
                        <dt className="text-sm text-mitti/70">Phone</dt>
                        <dd>
                            <a
                                href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}
                                className="font-semibold text-neem"
                            >
                                {site.phone}
                            </a>
                        </dd>
                    </div>

                    <div>
                        <dt className="text-sm text-mitti/70">Email</dt>
                        <dd>
                            <a
                                href={`mailto:${site.email}`}
                                className="font-semibold text-neem"
                            >
                                {site.email}
                            </a>
                        </dd>
                    </div>

                    <div>
                        <dt className="text-sm text-mitti/70">Location</dt>
                        <dd className="font-semibold text-neem">
                            {site.city}
                        </dd>
                    </div>
                </dl>
            </div>

            <form
                onSubmit={send}
                onChange={() => setSent(false)}
                className="rounded-2xl bg-white p-7 shadow-sm md:p-10"
            >
                <div className="grid gap-5 sm:grid-cols-2">
                    <label className="text-sm font-semibold text-neem">
                        Name
                        <input
                            name="name"
                            type="text"
                            required
                            autoComplete="name"
                            placeholder="Your full name"
                            className={field}
                        />
                    </label>

                    <label className="text-sm font-semibold text-neem">
                        Phone
                        <input
                            name="phone"
                            type="tel"
                            required
                            autoComplete="tel"
                            placeholder="Your phone number"
                            className={field}
                        />
                    </label>
                </div>

                <label className="mt-5 block text-sm font-semibold text-neem">
                    Email
                    <input
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        placeholder="Your email address"
                        className={field}
                    />
                </label>

                <label className="mt-5 block text-sm font-semibold text-neem">
                    Message
                    <textarea
                        name="message"
                        required
                        rows={5}
                        placeholder="Tell us about your garden project..."
                        className={field}
                    />
                </label>

                {sent && (
                    <p className="mt-5 flex items-center gap-2 text-sm font-medium text-green-700">
                        <span>✓</span>
                        Message sent successfully!
                    </p>
                )}

                <button
                    type="submit"
                    className="mt-7 w-full rounded-lg bg-neem px-6 py-3.5 font-semibold text-white transition-opacity hover:opacity-90"
                >
                    Send Message
                </button>
            </form>
        </section>
    );
}
