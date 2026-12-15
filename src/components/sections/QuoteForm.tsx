"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Icon from "@/components/sections/Icon";
import { carePlans, site } from "@/data/site";
import { validateQuote, type Quote, type QuoteErrors } from "@/lib/validate";

const services = [
    { id: "care", title: "Garden care", text: "Weekly cleaning and upkeep" },
    { id: "landscaping", title: "A new garden", text: "Design and build, one time" },
    { id: "both", title: "Both", text: "A new garden, then regular care" },
] as const;

// Austin ke hisaab se: "Society garden" aur "Farmhouse" India ke shabd the
const properties = ["House", "Townhome or condo", "Patio or balcony", "HOA or community garden", "Office or shop", "Large lot or ranch"];

const sizes = ["Under 500 sq ft", "500 to 2,000 sq ft", "Over 2,000 sq ft", "Not sure"];

const stepFields: (keyof Quote)[][] = [["service"], ["property", "size", "locality"], ["name", "phone"]];

const field =
    "mt-1 w-full min-w-0 rounded-xl border border-mitti/15 bg-white px-4 py-3 text-base outline-none transition focus:border-neem focus:ring-4 focus:ring-neem/10 aria-[invalid=true]:border-red-600";

function Choice({ name, checked, onChange, children }: { name: string; checked: boolean; onChange: () => void; children: React.ReactNode }) {
    return (
        <label
            className={`cursor-pointer rounded-xl border px-4 py-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-genda ${
                checked ? "border-neem bg-neem/5 text-neem" : "border-mitti/15 hover:border-neem/40"
            }`}
        >
            <input type="radio" name={name} checked={checked} onChange={onChange} className="sr-only" />
            {children}
        </label>
    );
}

// error screen reader ko bhi announce hota hai
function Err({ id, msg }: { id: string; msg?: string }) {
    return msg ? <p id={id} role="alert" className="mt-1 text-sm text-red-700">{msg}</p> : null;
}

export default function QuoteForm() {
    const [data, setData] = useState<Partial<Quote>>({ plan: "", property: "", size: "", locality: "", name: "", phone: "", message: "" });
    const [step, setStep] = useState(0);
    const [errors, setErrors] = useState<QuoteErrors>({});
    const [sent, setSent] = useState(false);
    const [sending, setSending] = useState(false);
    const [failed, setFailed] = useState("");
    const card = useRef<HTMLDivElement>(null);
    const firstRender = useRef(true);

    // Landscaping/plan buttons se aane par service pehle se select ho jati hai
    useEffect(() => {
        const onChoose = (e: Event) => {
            const { service, plan } = (e as CustomEvent).detail;
            setData((d) => ({ ...d, service, plan: plan ?? d.plan }));
            setStep(0);
            setErrors({});
            setSent(false);
        };
        window.addEventListener("choose-service", onChoose);
        return () => window.removeEventListener("choose-service", onChoose);
    }, []);

    // phone par step badalne par form ka upar wala hissa dikhta rahe
    useEffect(() => {
        if (firstRender.current) {
            firstRender.current = false;
            return;
        }
        card.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, [step, sent]);

    const set = (k: keyof Quote, v: string) => {
        setData((d) => ({ ...d, [k]: v }));
        setErrors((e) => ({ ...e, [k]: undefined }));
    };

    const stepIsValid = () => {
        const all = validateQuote(data);
        const found: QuoteErrors = {};
        stepFields[step].forEach((f) => {
            if (all[f]) found[f] = all[f];
        });
        setErrors(found);
        if (Object.keys(found).length) {
            // pehli galat field par focus
            const first = stepFields[step].find((f) => found[f]);
            window.setTimeout(() => (document.querySelector(`[data-field="${first}"]`) as HTMLElement | null)?.focus(), 0);
        }
        return Object.keys(found).length === 0;
    };

    const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (sending || !stepIsValid()) return;
        if (step < 2) {
            setStep(step + 1);
            return;
        }
        // aakhri step: enquiry email se jati hai (/api/quote)
        setSending(true);
        setFailed("");
        try {
            const company = new FormData(e.currentTarget).get("company") ?? "";
            const res = await fetch("/api/quote", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...data, company }),
            });
            if (res.ok) {
                setSent(true);
            } else {
                // dev me asli wajah dikhao, live site par sirf friendly message
                const info = await res.json().catch(() => null);
                const why = process.env.NODE_ENV !== "production" ? ` [${res.status}${info?.reason ? `: ${info.reason}` : ""}]` : "";
                setFailed(`Sorry, we couldn't send your enquiry. Please email us at ${site.email}.${why}`);
            }
        } catch {
            setFailed(`No connection. Please try again, or email us at ${site.email}.`);
        } finally {
            setSending(false);
        }
    };

    const bad = (k: keyof Quote) => ({ "aria-invalid": errors[k] ? true : undefined, "aria-describedby": errors[k] ? `err-${k}` : undefined, "data-field": k });

    return (
        <section id="quote" className="overflow-hidden bg-neem py-14 sm:py-24">
            <div className="container-x grid gap-8 sm:gap-12 lg:grid-cols-[1fr_1.2fr]">
                <div className="text-kota">
                    <h2 className="text-3xl text-white sm:text-4xl md:text-5xl">Get a free quote</h2>
                    <p className="mt-3 max-w-md text-sm text-kota/80 sm:mt-4 sm:text-base">Three short questions. We’ll call you to fix a time for the site visit.</p>

                    <div className="mt-6 flex flex-wrap gap-3 sm:mt-8">
                        <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className="btn border border-white/30 text-white hover:bg-white/10">
                            <Icon name="phone" className="h-4 w-4" />
                            {site.phone}
                        </a>
                        <a href={`mailto:${site.email}`} className="btn border border-white/30 text-white hover:bg-white/10">
                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <rect x="3" y="5" width="18" height="14" rx="2" />
                                <path d="m3 7 9 6 9-6" />
                            </svg>
                            Email Us
                        </a>
                    </div>
                </div>

                <div ref={card} className="min-w-0 scroll-mt-24 rounded-3xl bg-white p-5 sm:rounded-[2rem] sm:p-8 md:p-10">
                    {sent ? (
                        <div role="status" className="py-8 text-center sm:py-10">
                            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-leaf text-white">
                                <Icon name="check" className="h-7 w-7" />
                            </span>
                            <h3 className="mt-5 text-2xl sm:text-3xl">Enquiry received</h3>
                            <p className="mt-2 text-sm text-mitti/80 sm:text-base">Thank you, {data.name}! We’ll call you soon on {data.phone}.</p>
                        </div>
                    ) : (
                        <form onSubmit={onSubmit} noValidate>
                            {/* bot-trap: insaan ko dikhti nahi */}
                            <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />
                            <div className="flex gap-1.5" aria-hidden="true">
                                {[0, 1, 2].map((i) => (
                                    <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors ${i <= step ? "bg-leaf" : "bg-kota"}`} />
                                ))}
                            </div>
                            <p className="mt-3 text-sm text-mitti/60" aria-live="polite">Step {step + 1} of 3</p>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={step}
                                    initial={{ opacity: 0, x: 24 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -24 }}
                                    transition={{ duration: 0.25 }}
                                    className="mt-5 space-y-5 sm:mt-6 sm:space-y-6"
                                >
                                    {step === 0 && (
                                        <>
                                            <fieldset>
                                                <legend className="font-display text-xl text-neem sm:text-2xl">What do you need?</legend>
                                                <div className="mt-4 grid gap-3">
                                                    {services.map((s, i) => (
                                                        <Choice key={s.id} name="service" checked={data.service === s.id} onChange={() => set("service", s.id)}>
                                                            <span className="block font-semibold" {...(i === 0 ? { "data-field": "service", tabIndex: -1 } : {})}>{s.title}</span>
                                                            <span className="text-sm text-mitti/70">{s.text}</span>
                                                        </Choice>
                                                    ))}
                                                </div>
                                                <Err id="err-service" msg={errors.service} />
                                            </fieldset>

                                            {(data.service === "care" || data.service === "both") && (
                                                <label className="block">
                                                    <span className="text-sm font-semibold">Plan (optional)</span>
                                                    <select value={data.plan} onChange={(e) => set("plan", e.target.value)} className={field}>
                                                        <option value="">Not decided yet</option>
                                                        {carePlans.map((p) => (
                                                            <option key={p.id} value={p.id}>{p.name}: {p.visits}</option>
                                                        ))}
                                                    </select>
                                                </label>
                                            )}
                                        </>
                                    )}

                                    {step === 1 && (
                                        <>
                                            <fieldset>
                                                <legend className="font-display text-xl text-neem sm:text-2xl">Tell us about the space</legend>
                                                <div className="mt-4 flex flex-wrap gap-2">
                                                    {properties.map((p, i) => (
                                                        <Choice key={p} name="property" checked={data.property === p} onChange={() => set("property", p)}>
                                                            <span {...(i === 0 ? { "data-field": "property", tabIndex: -1 } : {})}>{p}</span>
                                                        </Choice>
                                                    ))}
                                                </div>
                                                <Err id="err-property" msg={errors.property} />
                                            </fieldset>

                                            <fieldset>
                                                <legend className="text-sm font-semibold">How big is it?</legend>
                                                <div className="mt-2 flex flex-wrap gap-2">
                                                    {sizes.map((s, i) => (
                                                        <Choice key={s} name="size" checked={data.size === s} onChange={() => set("size", s)}>
                                                            <span {...(i === 0 ? { "data-field": "size", tabIndex: -1 } : {})}>{s}</span>
                                                        </Choice>
                                                    ))}
                                                </div>
                                                <Err id="err-size" msg={errors.size} />
                                            </fieldset>

                                            <label className="block">
                                                <span className="text-sm font-semibold">Neighborhood</span>
                                                <input
                                                    value={data.locality}
                                                    onChange={(e) => set("locality", e.target.value)}
                                                    placeholder="e.g. Zilker or Hyde Park"
                                                    autoComplete="address-level3"
                                                    className={field}
                                                    {...bad("locality")}
                                                />
                                                <Err id="err-locality" msg={errors.locality} />
                                            </label>
                                        </>
                                    )}

                                    {step === 2 && (
                                        <>
                                            <p className="font-display text-xl text-neem sm:text-2xl">Where can we reach you?</p>

                                            <label className="block">
                                                <span className="text-sm font-semibold">Name</span>
                                                <input value={data.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" className={field} {...bad("name")} />
                                                <Err id="err-name" msg={errors.name} />
                                            </label>

                                            <label className="block">
                                                <span className="text-sm font-semibold">Phone number</span>
                                                <input
                                                    value={data.phone}
                                                    onChange={(e) => set("phone", e.target.value)}
                                                    type="tel"
                                                    inputMode="tel"
                                                    autoComplete="tel"
                                                    placeholder="(512) 555-0143"
                                                    className={field}
                                                    {...bad("phone")}
                                                />
                                                <Err id="err-phone" msg={errors.phone} />
                                            </label>

                                            <label className="block">
                                                <span className="text-sm font-semibold">Anything else we should know? (optional)</span>
                                                <textarea value={data.message} onChange={(e) => set("message", e.target.value)} rows={3} className={field} />
                                            </label>
                                        </>
                                    )}
                                </motion.div>
                            </AnimatePresence>

                            <div className="mt-7 flex items-center justify-between gap-3 sm:mt-8">
                                {step > 0 ? (
                                    <button type="button" onClick={() => { setErrors({}); setStep(step - 1); }} className="btn-ghost">Back</button>
                                ) : (
                                    <span />
                                )}
                                <button type="submit" disabled={sending} className={`${step < 2 ? "btn-primary" : "btn-accent"} disabled:opacity-60`}>
                                    {step < 2 ? "Next" : sending ? "Sending..." : "Send Enquiry"}
                                </button>
                            </div>
                            {failed && <p role="alert" className="mt-4 text-sm text-red-700">{failed}</p>}
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}