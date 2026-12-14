
"use client";

import { useState } from "react";
import Icon from "@/components/sections/Icon";
import { areas, site } from "@/data/site";

export default function ServiceAreas() {
    const [active, setActive] = useState<string | null>(null);

    const query = encodeURIComponent(
        active ? `${active}, ${site.city}` : site.city
    );



    return (
        <section id="areas" className="py-24">
            <div className="container-x">
                <div className="grid overflow-hidden rounded-2xl border border-neem/10 bg-white shadow-sm lg:grid-cols-2">

                    {/* Service Areas */}
                    <div className="p-8 md:p-12">
                        <h2 className="text-3xl md:text-4xl">
                            Where we work
                        </h2>

                        <p className="mt-3 text-mitti/80">
                            The {site.name} team covers these areas in and around {site.city}.
                        </p>

                        <ul className="mt-8 grid border-t border-neem/10 sm:grid-cols-2 sm:gap-x-8">
                            {areas.map((a) => (
                                <li key={a} className="border-b border-neem/10">
                                    <button
                                        type="button"
                                        aria-pressed={a === active}
                                        onClick={() => setActive(a)}
                                        className={`flex w-full items-center gap-3 py-4 text-left transition-colors hover:text-leaf ${
                                            a === active
                                                ? "font-semibold text-leaf"
                                                : "text-neem"
                                        }`}
                                    >
                                        <Icon
                                            name="pin"
                                            className="h-4 w-4 shrink-0 text-leaf"
                                        />
                                        {a}
                                    </button>
                                </li>
                            ))}
                        </ul>

                        <p className="mt-10 text-sm text-mitti/70">
                            Don’t see your area? Get in touch with us.
                        </p>

                        {/* Contact Buttons */}
                        <div className="mt-4 flex flex-wrap items-center gap-3">
                            <a
                                href={`mailto:${site.email}`}
                                className="rounded-lg bg-neem px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
                            >
                                Email Us
                            </a>

                            <a
                                href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}
                                className="rounded-lg border border-neem/20 px-6 py-3 text-sm font-semibold text-neem transition-colors hover:border-neem"
                            >
                                Call {site.phone}
                            </a>
                        </div>


                    </div>

                    {/* Google Map */}
                    <iframe
                        title={`Map of ${active ?? site.city}`}
                        src={`https://maps.google.com/maps?q=${query}&z=${active ? 14 : 11}&output=embed`}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="h-80 w-full border-0 lg:h-full lg:min-h-[30rem]"
                    />
                </div>
            </div>
        </section>
    );
}
