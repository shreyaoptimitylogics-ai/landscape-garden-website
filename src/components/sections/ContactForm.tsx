"use client";

import type { FormEvent } from "react";
import { site } from "@/data/site";

const field = "mt-2 w-full rounded-lg border border-neem/20 bg-white px-4 py-3 text-neem outline-none focus:border-neem focus:ring-2 focus:ring-neem/20";

export default function ContactForm() {
    // opens WhatsApp with the details filled in
    const send = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const text = `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nEmail: ${data.get("email") || "-"}\n\n${data.get("message")}`;
        window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    };

    return (
        <section className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_1.3fr]">
            <div>
                <h1 className="text-4xl md:text-5xl">Contact us</h1>
                <p className="mt-4 max-w-sm text-mitti/80">Have a question about your garden? Send us a message.</p>

                <dl className="mt-10 space-y-6">
                    <div>
                        <dt className="text-sm text-mitti/70">Phone</dt>
                        <dd><a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="font-semibold text-neem">{site.phone}</a></dd>
                    </div>
                    <div>
                        <dt className="text-sm text-mitti/70">Email</dt>
                        <dd><a href={`mailto:${site.email}`} className="font-semibold text-neem">{site.email}</a></dd>
                    </div>
                    <div>
                        <dt className="text-sm text-mitti/70">Location</dt>
                        <dd className="font-semibold text-neem">{site.city}</dd>
                    </div>
                </dl>
            </div>

            <form onSubmit={send} className="rounded-2xl bg-white p-7 shadow-sm md:p-10">
                <div className="grid gap-5 sm:grid-cols-2">
                    <label className="text-sm font-semibold text-neem">
                        Name
                        <input name="name" required autoComplete="name" className={field} />
                    </label>
                    <label className="text-sm font-semibold text-neem">
                        Phone
                        <input name="phone" type="tel" required autoComplete="tel" className={field} />
                    </label>
                </div>
                <label className="mt-5 block text-sm font-semibold text-neem">
                    Email (optional)
                    <input name="email" type="email" autoComplete="email" className={field} />
                </label>
                <label className="mt-5 block text-sm font-semibold text-neem">
                    Message
                    <textarea name="message" required rows={5} className={field} />
                </label>
                <button type="submit" className="mt-7 w-full rounded-lg bg-neem px-6 py-3.5 font-semibold text-white transition-opacity hover:opacity-90">
                    Send on WhatsApp
                </button>
            </form>
        </section>
    );
}