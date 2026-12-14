"use client";

import { useEffect, useState, type FormEvent } from "react";
import { motion } from "motion/react";
import Icon from "@/components/sections/Icon";
import { carePlans, landscapeServices, site } from "@/data/site";

const ease = [0.22, 1, 0.36, 1] as const;

const field = "mt-1 w-full min-w-0 rounded-xl border border-neem/15 bg-white px-4 py-3 text-base font-normal text-neem outline-none transition focus:border-neem focus:ring-4 focus:ring-neem/10";

// popup booking form: clicked plan pehle se selected, details WhatsApp par jaati hain
function BookingForm({ initial, onClose }: { initial: string; onClose: () => void }) {
    const [selected, setSelected] = useState(initial);
    const options = [
        ...carePlans.map((p) => ({ id: String(p.id), name: p.name, visits: p.visits, price: p.price })),
        { id: "landscaping", name: "Landscaping", visits: "Free site visit", price: "Fixed quote" },
    ];
    const current = options.find((o) => o.id === selected) ?? options[0];

    const send = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const text = `Booking: ${current.name} (${current.visits}), ${current.price}\nName: ${data.get("name")}\nPhone: ${data.get("phone")}\nAddress: ${data.get("address")}\nPreferred date: ${data.get("date") || "-"}`;
        window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
        onClose();
    };

    return (
        <dialog
            ref={(d) => { if (d && !d.open) d.showModal(); }}
            onClose={onClose}
            aria-labelledby="booking-title"
            className="m-auto max-h-[92svh] w-[min(94vw,34rem)] overflow-y-auto rounded-3xl bg-kota p-0 text-mitti shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm sm:rounded-[2rem]"
        >
            <div className="relative bg-neem px-5 py-6 pr-16 text-kota sm:px-8 sm:py-7">
                <button type="button" aria-label="Close" onClick={onClose} className="absolute right-3 top-3 grid h-10 w-10 cursor-pointer place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-white/20 sm:right-4 sm:top-4">
                    ×
                </button>
                <p className="font-display text-sm italic text-genda sm:text-base">Book your visit</p>
                <h3 id="booking-title" className="mt-1 text-2xl text-white sm:text-3xl">{current.name}</h3>
                <p className="mt-2 text-xs text-kota/80 sm:text-sm">{current.visits} · {current.price}</p>
            </div>

            <form onSubmit={send} className="space-y-4 p-5 sm:space-y-5 sm:p-8">
                {initial !== "landscaping" && (
                    <fieldset>
                        <legend className="text-sm font-semibold text-neem">Your plan</legend>
                        <div className="mt-2 grid grid-cols-1 gap-2 min-[400px]:grid-cols-2">
                            {options.filter((o) => o.id !== "landscaping").map((o) => {
                                const on = o.id === selected;
                                return (
                                    <label key={o.id} className={`cursor-pointer rounded-2xl border-2 px-4 py-3 transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-genda/50 ${on ? "border-neem bg-white shadow-md" : "border-transparent bg-white/60 hover:border-neem/30"}`}>
                                        <input type="radio" name="plan" checked={on} onChange={() => setSelected(o.id)} className="sr-only" />
                                        <span className="flex items-center justify-between gap-2 font-semibold text-neem">
                                            {o.name}
                                            {on && <Icon name="check" className="h-4 w-4 shrink-0 text-leaf" />}
                                        </span>
                                        <span className="mt-0.5 block text-xs text-mitti/70">{o.visits}</span>
                                    </label>
                                );
                            })}
                        </div>
                    </fieldset>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm font-semibold text-neem">
                        Name
                        <input name="name" required autoComplete="name" className={field} />
                    </label>
                    <label className="block text-sm font-semibold text-neem">
                        Mobile number
                        <input name="phone" type="tel" required pattern="[0-9+\(\)\- ]{10,20}" title="Enter a valid phone number" autoComplete="tel" className={field} />
                    </label>
                </div>
                <label className="block text-sm font-semibold text-neem">
                    Address
                    <textarea name="address" required rows={2} autoComplete="street-address" className={field} />
                </label>
                <label className="block text-sm font-semibold text-neem">
                    Preferred date (optional)
                    <input name="date" type="date" className={field} />
                </label>
                <button type="submit" className="btn-accent w-full cursor-pointer justify-center">
                    Book on WhatsApp
                </button>
            </form>
        </dialog>
    );
}

const tabs = [
    { key: "care", label: "Garden care" },
    { key: "landscaping", label: "Landscaping" },
] as const;

export default function CarePlans() {
    const [tab, setTab] = useState<"care" | "landscaping">("care");
    const [choice, setChoice] = useState<string | null>(null);

    // any link ending in #landscaping opens the Landscaping tab
    useEffect(() => {
        const show = () => {
            setTab("landscaping");
            window.setTimeout(() => document.getElementById("plans")?.scrollIntoView({ behavior: "smooth" }), 100);
        };
        const onHash = () => window.location.hash === "#landscaping" && show();
        const onClick = (e: MouseEvent) => {
            const link = (e.target as Element).closest?.("a");
            const href = link?.getAttribute("href") ?? "";
            if (href.endsWith("#landscaping")) show();
            // the "Plans" link always shows the care plans
            if (href.endsWith("#plans")) setTab("care");
        };
        onHash();
        window.addEventListener("hashchange", onHash);
        document.addEventListener("click", onClick);
        return () => {
            window.removeEventListener("hashchange", onHash);
            document.removeEventListener("click", onClick);
        };
    }, []);

    return (
        <section id="plans" className="relative overflow-hidden bg-white py-14 sm:py-28">
            <div className="container-x">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className="font-display text-base italic text-leaf sm:text-lg">{tab === "care" ? "Pick how often we visit" : "Design and build"}</p>
                        <h2 className="mt-1 text-3xl sm:text-4xl md:text-5xl lg:text-6xl">{tab === "care" ? "Garden care plans" : "Landscaping"}</h2>
                        <p className="mt-3 max-w-md text-sm text-mitti/80 sm:text-base">
                            {tab === "care" ? "A fixed monthly price. Change or cancel your plan any time." : "A one-time project with a fixed quote."}
                        </p>
                    </div>

                    <div role="group" aria-label="Type of work" className="flex w-fit max-w-full shrink-0 rounded-full border border-neem/20 p-1">
                        {tabs.map((t) => (
                            <button
                                key={t.key}
                                type="button"
                                aria-pressed={tab === t.key}
                                onClick={() => setTab(t.key)}
                                className={`cursor-pointer whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5 ${tab === t.key ? "bg-neem text-white" : "text-neem hover:bg-kota"}`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>
                </div>

                {tab === "care" ? (
                    // simple cards
                    <ul className="mx-auto mt-10 grid max-w-md items-stretch gap-6 sm:mt-14 md:max-w-none md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                        {carePlans.map((p, i) => {
                            const hl = !!p.popular;
                            // tablet par aakhri akela card beech me
                            const lastOdd = i === carePlans.length - 1 && carePlans.length % 2 === 1;
                            return (
                                <motion.li
                                    key={p.id}
                                    initial={{ opacity: 0, y: 60 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, amount: 0.15 }}
                                    transition={{ duration: 0.8, delay: i * 0.1, ease }}
                                    whileHover={{ y: -6 }}
                                    className={`min-w-0 ${lastOdd ? "md:col-span-2 md:w-[calc(50%-0.75rem)] md:justify-self-center lg:col-span-1 lg:w-auto" : ""}`}
                                >
                                    <article className={`relative flex h-full flex-col overflow-hidden rounded-3xl ${hl ? "bg-neem text-kota" : "bg-kota"}`}>
                                        {/* upar: naam aur price */}
                                        <div className="px-6 pb-6 pt-7 sm:px-8 sm:pt-8">
                                            <div className="flex items-center justify-between gap-3">
                                                <span className={`font-display text-base italic ${hl ? "text-genda" : "text-leaf"}`}>{String(i + 1).padStart(2, "0")}</span>
                                                {hl && <span className="rounded-full bg-genda px-3 py-1 text-xs font-semibold text-mitti">Most popular</span>}
                                            </div>
                                            <h3 className={`mt-3 text-3xl sm:text-4xl ${hl ? "text-white" : "text-neem"}`}>{p.name}</h3>
                                            <p className={`mt-1 text-sm sm:text-base ${hl ? "text-kota/80" : "text-mitti/70"}`}>{p.visits}</p>
                                            <p className={`mt-6 text-balance font-display text-2xl leading-tight sm:text-3xl ${hl ? "text-white" : "text-neem"}`}>{p.price}</p>
                                        </div>


                                        {/* neeche: kya milta hai aur button */}
                                        <div className={`mx-6 flex flex-1 flex-col border-t pb-6 pt-6 sm:mx-8 sm:pb-8 ${hl ? "border-white/15" : "border-neem/10"}`}>
                                            <ul className="flex-1 space-y-2.5 text-sm sm:space-y-3 sm:text-base">
                                                {p.includes.map((item) => (
                                                    <li key={item} className="flex gap-3">
                                                        <Icon name="check" className={`mt-0.5 h-5 w-5 shrink-0 ${hl ? "text-genda" : "text-leaf"}`} />{item}
                                                    </li>
                                                ))}
                                            </ul>
                                            <button
                                                type="button"
                                                onClick={() => setChoice(String(p.id))}
                                                className={`group mt-7 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition-colors ${
                                                    hl ? "bg-genda text-mitti hover:brightness-105" : "bg-neem text-white hover:bg-leaf"
                                                }`}
                                            >
                                                Choose {p.name}
                                                <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                                            </button>
                                        </div>
                                    </article>
                                </motion.li>
                            );
                        })}
                    </ul>
                ) : (
                    <ul className="mt-10 grid gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
                        {landscapeServices.map((item, i) => (
                            <li key={item.title} className="flex flex-col rounded-3xl bg-kota p-7">
                                <span className="font-display text-base italic text-leaf">{String(i + 1).padStart(2, "0")}</span>
                                <h3 className="mt-3 text-2xl text-neem">{item.title}</h3>
                                <p className="mt-2 text-mitti/75">{item.text}</p>
                            </li>
                        ))}
                        <li className="flex flex-col justify-between gap-6 rounded-3xl bg-neem p-7">
                            <p className="font-display text-2xl text-white">Not sure what your space needs?</p>
                            <button type="button" onClick={() => setChoice("landscaping")} className="btn-accent w-full cursor-pointer justify-center">
                                Book a free site visit
                            </button>
                        </li>
                    </ul>
                )}


            </div>

            {choice && <BookingForm initial={choice} onClose={() => setChoice(null)} />}
        </section>
    );
}