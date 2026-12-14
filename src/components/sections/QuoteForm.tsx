
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Icon from "@/components/sections/Icon";
import { carePlans, site } from "@/data/site";
import { validateQuote, type Quote, type QuoteErrors } from "@/lib/validate";

const services = [
    { id: "care", title: "Garden care", text: "Weekly cleaning and upkeep" },
    { id: "landscaping", title: "A new garden", text: "Design and build, one time" },
    { id: "both", title: "Both", text: "A new garden, then regular care" },
] as const;

const properties = [
    "House or bungalow",
    "Terrace or balcony",
    "Society garden",
    "Office or shop",
    "Farmhouse",
];

const sizes = [
    "Under 500 sq ft",
    "500 to 2,000 sq ft",
    "Over 2,000 sq ft",
    "Not sure",
];

const stepFields: (keyof Quote)[][] = [
    ["service"],
    ["property", "size", "locality"],
    ["name", "phone"],
];

const field =
    "mt-1 w-full rounded-xl border border-mitti/15 bg-white px-4 py-3 focus:border-neem";

function Choice({
                    name,
                    checked,
                    onChange,
                    children,
                }: {
    name: string;
    checked: boolean;
    onChange: () => void;
    children: React.ReactNode;
}) {
    return (
        <label
            className={`cursor-pointer rounded-xl border px-4 py-3 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-genda ${
                checked
                    ? "border-neem bg-neem/5 text-neem"
                    : "border-mitti/15 hover:border-neem/40"
            }`}
        >
            <input
                type="radio"
                name={name}
                checked={checked}
                onChange={onChange}
                className="sr-only"
            />
            {children}
        </label>
    );
}

function Err({ msg }: { msg?: string }) {
    return msg ? (
        <p className="mt-1 text-sm text-red-700">{msg}</p>
    ) : null;
}

export default function QuoteForm() {
    const [data, setData] = useState<Partial<Quote>>({
        plan: "",
        property: "",
        size: "",
        locality: "",
        name: "",
        phone: "",
        message: "",
    });

    const [step, setStep] = useState(0);
    const [errors, setErrors] = useState<QuoteErrors>({});
    const [sent, setSent] = useState(false);

    useEffect(() => {
        const onChoose = (e: Event) => {
            const { service, plan } = (e as CustomEvent).detail;

            setData((d) => ({
                ...d,
                service,
                plan: plan ?? d.plan,
            }));

            setStep(0);
            setSent(false);
        };

        window.addEventListener("choose-service", onChoose);

        return () =>
            window.removeEventListener("choose-service", onChoose);
    }, []);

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

        return Object.keys(found).length === 0;
    };

    const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!stepIsValid()) return;

        if (step < 2) {
            setStep(step + 1);
            return;
        }

        // Demo submission: show success without sending actual enquiry
        setSent(true);
    };

    return (
        <section id="quote" className="bg-neem py-24">
            <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.2fr]">
                <div className="text-kota">
                    <h2 className="text-4xl text-white md:text-5xl">
                        Get a free quote
                    </h2>

                    <p className="mt-4 max-w-md text-kota/80">
                        Three short questions. We’ll call you to fix a time
                        for the site visit.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <a
                            href={`tel:${site.phone.replace(/[^\d+]/g, "")}`}
                            className="btn border border-white/30 text-white hover:bg-white/10"
                        >
                            <Icon name="phone" className="h-4 w-4" />
                            {site.phone}
                        </a>

                        <a
                            href={`mailto:${site.email}`}
                            className="btn border border-white/30 text-white hover:bg-white/10"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <rect x="3" y="5" width="18" height="14" rx="2" />
                                <path d="m3 7 9 6 9-6" />
                            </svg>
                            Email Us
                        </a>
                    </div>
                </div>

                <div className="rounded-[2rem] bg-white p-6 md:p-10">
                    {sent ? (
                        <div className="py-10 text-center">
                            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-leaf text-white">
                                <Icon name="check" className="h-7 w-7" />
                            </span>

                            <h3 className="mt-5 text-3xl">
                                Enquiry received
                            </h3>

                            <p className="mt-2 text-mitti/80">
                                Thank you, {data.name}! We’ll call you soon
                                on {data.phone}.
                            </p>
                        </div>
                    ) : (
                        <form onSubmit={onSubmit} noValidate>
                            <div className="flex gap-1.5" aria-hidden="true">
                                {[0, 1, 2].map((i) => (
                                    <span
                                        key={i}
                                        className={`h-1.5 flex-1 rounded-full transition-colors ${
                                            i <= step ? "bg-leaf" : "bg-kota"
                                        }`}
                                    />
                                ))}
                            </div>

                            <p className="mt-3 text-sm text-mitti/60">
                                Step {step + 1} of 3
                            </p>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={step}
                                    initial={{ opacity: 0, x: 24 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -24 }}
                                    transition={{ duration: 0.25 }}
                                    className="mt-6 space-y-6"
                                >
                                    {step === 0 && (
                                        <>
                                            <fieldset>
                                                <legend className="font-display text-2xl text-neem">
                                                    What do you need?
                                                </legend>

                                                <div className="mt-4 grid gap-3">
                                                    {services.map((s) => (
                                                        <Choice
                                                            key={s.id}
                                                            name="service"
                                                            checked={data.service === s.id}
                                                            onChange={() =>
                                                                set("service", s.id)
                                                            }
                                                        >
                                                            <span className="block font-semibold">
                                                                {s.title}
                                                            </span>
                                                            <span className="text-sm text-mitti/70">
                                                                {s.text}
                                                            </span>
                                                        </Choice>
                                                    ))}
                                                </div>

                                                <Err msg={errors.service} />
                                            </fieldset>

                                            {(data.service === "care" ||
                                                data.service === "both") && (
                                                <label className="block">
                                                    <span className="text-sm font-semibold">
                                                        Plan (optional)
                                                    </span>

                                                    <select
                                                        value={data.plan}
                                                        onChange={(e) =>
                                                            set("plan", e.target.value)
                                                        }
                                                        className={field}
                                                    >
                                                        <option value="">
                                                            Not decided yet
                                                        </option>

                                                        {carePlans.map((p) => (
                                                            <option
                                                                key={p.id}
                                                                value={p.id}
                                                            >
                                                                {p.name}: {p.visits}
                                                            </option>
                                                        ))}
                                                    </select>
                                                </label>
                                            )}
                                        </>
                                    )}

                                    {step === 1 && (
                                        <>
                                            <fieldset>
                                                <legend className="font-display text-2xl text-neem">
                                                    Tell us about the space
                                                </legend>

                                                <div className="mt-4 flex flex-wrap gap-2">
                                                    {properties.map((p) => (
                                                        <Choice
                                                            key={p}
                                                            name="property"
                                                            checked={data.property === p}
                                                            onChange={() =>
                                                                set("property", p)
                                                            }
                                                        >
                                                            {p}
                                                        </Choice>
                                                    ))}
                                                </div>

                                                <Err msg={errors.property} />
                                            </fieldset>

                                            <fieldset>
                                                <legend className="text-sm font-semibold">
                                                    How big is it?
                                                </legend>

                                                <div className="mt-2 flex flex-wrap gap-2">
                                                    {sizes.map((s) => (
                                                        <Choice
                                                            key={s}
                                                            name="size"
                                                            checked={data.size === s}
                                                            onChange={() =>
                                                                set("size", s)
                                                            }
                                                        >
                                                            {s}
                                                        </Choice>
                                                    ))}
                                                </div>

                                                <Err msg={errors.size} />
                                            </fieldset>

                                            <label className="block">
                                                <span className="text-sm font-semibold">
                                                    Area
                                                </span>

                                                <input
                                                    value={data.locality}
                                                    onChange={(e) =>
                                                        set("locality", e.target.value)
                                                    }
                                                    placeholder="Enter your location"
                                                    className={field}
                                                />

                                                <Err msg={errors.locality} />
                                            </label>
                                        </>
                                    )}

                                    {step === 2 && (
                                        <>
                                            <p className="font-display text-2xl text-neem">
                                                Where can we reach you?
                                            </p>

                                            <label className="block">
                                                <span className="text-sm font-semibold">
                                                    Name
                                                </span>

                                                <input
                                                    value={data.name}
                                                    onChange={(e) =>
                                                        set("name", e.target.value)
                                                    }
                                                    autoComplete="name"
                                                    className={field}
                                                />

                                                <Err msg={errors.name} />
                                            </label>

                                            <label className="block">
                                                <span className="text-sm font-semibold">
                                                    Mobile number
                                                </span>

                                                <input
                                                    value={data.phone}
                                                    onChange={(e) =>
                                                        set("phone", e.target.value)
                                                    }
                                                    type="tel"
                                                    inputMode="tel"
                                                    autoComplete="tel"
                                                    className={field}
                                                />

                                                <Err msg={errors.phone} />
                                            </label>

                                            <label className="block">
                                                <span className="text-sm font-semibold">
                                                    Anything else we should know? (optional)
                                                </span>

                                                <textarea
                                                    value={data.message}
                                                    onChange={(e) =>
                                                        set("message", e.target.value)
                                                    }
                                                    rows={3}
                                                    className={field}
                                                />
                                            </label>
                                        </>
                                    )}
                                </motion.div>
                            </AnimatePresence>

                            <div className="mt-8 flex items-center justify-between gap-3">
                                {step > 0 ? (
                                    <button
                                        type="button"
                                        onClick={() => setStep(step - 1)}
                                        className="btn-ghost"
                                    >
                                        Back
                                    </button>
                                ) : (
                                    <span />
                                )}

                                <button
                                    type="submit"
                                    className={
                                        step < 2 ? "btn-primary" : "btn-accent"
                                    }
                                >
                                    {step < 2 ? "Next" : "Send Enquiry"}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}
