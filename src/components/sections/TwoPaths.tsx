"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { landscapeServices } from "@/data/site";

type Tab = "care" | "build";
type Item = { title: string; text: string; image: string };

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const phases = ["Plan", "Build", "Plant", "Handover"];
const AUTO_MS = 4200;
const ease = [0.22, 1, 0.36, 1] as const;
const LEAF = "M12 2C19 7 20 15 12 22C4 15 5 7 12 2Z";

const careImages = [
    "/images/Autumn-garden-leaf-raking.webp",
    "/images/Sunlit-garden-mower-and-flower-beds.webp",
    "/images/Sunlit-garden-watering-bloom.webp",
    "/images/Smartphone-garden-view.webp",
];
const buildImages = [
    "/images/Sunlit-garden-design-workspace.webp",
    "/images/Sunlit-garden-path-to-patio.webp",
    "/images/Sunlit-urban-balcony-garden-retreat.webp",
    "/images/Sunlit-garden-irrigation-in-bloom.webp",
    "/images/Twilight-garden-with-warm-lights.webp",
];

const careItems: Item[] = [
    { title: "Waste and dry leaves cleared", text: "Every visit we clear fallen leaves, weeds and waste, and take it away with us.", image: careImages[0] },
    { title: "Lawn mowing and lawn care", text: "Mowing, edging and feeding so the lawn stays thick, even and green.", image: careImages[1] },
    { title: "Watering, fertiliser and trimming", text: "Right water, right feed and neat trimming for plants, hedges and flower beds.", image: careImages[2] },
    { title: "Photos on WhatsApp after every visit", text: "You see your garden's progress on your phone, wherever you are.", image: careImages[3] },
];

const tabs: { key: Tab; label: string; sub: string }[] = [
    { key: "care", label: "Garden care", sub: "Every week" },
    { key: "build", label: "Landscaping", sub: "One-time project" },
];

const reveal = {
    initial: { opacity: 0, y: 60 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.9, ease },
};

// button dabane par quote form tak jao aur landscaping select karo
function goToForm() {
    const form = document.getElementById("quote");
    if (!form) {
        window.location.assign("/#quote");
        return;
    }
    window.dispatchEvent(new CustomEvent("choose-service", { detail: { service: "landscaping" } }));
    form.scrollIntoView({ behavior: "smooth", block: "start" });
}

// chhote plus-nishan jo halke se chamakte hain
function Twinkle({ className = "", delay = 0 }: { className?: string; delay?: number }) {
    return (
        <motion.svg
            aria-hidden="true"
            viewBox="-6 -6 12 12"
            className={`absolute z-10 h-3 w-3 drop-shadow ${className}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
            animate={{ opacity: [0.15, 1, 0.15], scale: [0.8, 1.1, 0.8] }}
            transition={{ duration: 3.2, repeat: Infinity, delay, ease: "easeInOut" }}
        >
            <path d="M0 -5V5M-5 0H5" />
        </motion.svg>
    );
}

// beech ka bada gol "specimen": ghoomta text ring + photo
function Specimen({ care, item, index, count, ring }: { care: boolean; item: Item; index: number; count: number; ring: string }) {
    const pid = `spec-${useId().replace(/:/g, "")}`;

    return (
        <div className="relative mx-auto aspect-square w-full max-w-[16rem] min-[400px]:max-w-[19rem] sm:max-w-[22rem] xl:max-w-[24rem]">
            <motion.svg
                aria-hidden="true"
                viewBox="0 0 200 200"
                className={`absolute inset-0 h-full w-full ${care ? "text-neem/60" : "text-neem/70"}`}
                animate={{ rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            >
                <defs>
                    <path id={pid} d="M100 100m-90 0a90 90 0 1 1 180 0a90 90 0 1 1-180 0" />
                </defs>
                <text className="fill-current text-[8px] font-semibold uppercase tracking-[0.2em]">
                    <textPath href={`#${pid}`} textLength="560" lengthAdjust="spacing">{ring}</textPath>
                </text>
            </motion.svg>

            <div aria-hidden="true" className="absolute inset-[11%] rounded-full border border-dashed border-neem/25" />

            <div className="absolute inset-[15%] overflow-hidden rounded-full bg-neem shadow-[0_30px_50px_-30px_rgba(30,60,40,0.6)]">
                <AnimatePresence initial={false}>
                    <motion.div
                        key={item.image}
                        className="absolute inset-0"
                        initial={{ opacity: 0, scale: 1.18 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.9, ease }}
                    >
                        <Image src={item.image} alt={item.title} fill sizes="(min-width: 1024px) 320px, 70vw" className="object-cover" />
                    </motion.div>
                </AnimatePresence>
                {/* halka andar ka saya, taaki photo gol me baithi lage */}
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_40px_rgba(0,0,0,0.25)]" />
                <span className="text-white">
                    <Twinkle className="left-[18%] top-[24%]" />
                    <Twinkle className="right-[16%] top-[30%]" delay={1.2} />
                    <Twinkle className="bottom-[22%] left-[24%]" delay={2.1} />
                </span>
            </div>

            <span className={`absolute bottom-[9%] left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 font-display text-xs italic tabular-nums sm:px-4 sm:py-1.5 sm:text-sm ${care ? "bg-neem text-white" : "bg-genda text-neem"}`}>
                {String(index + 1).padStart(2, "0")} of {String(count).padStart(2, "0")}
            </span>
        </div>
    );
}

// ek label: text + leader line jo beech ke gol tak jaati hai
function Label({ item, n, on, run, side, care, onPick }: {
    item: Item; n: number; on: boolean; run: boolean; side: "left" | "right"; care: boolean; onPick: () => void;
}) {
    const left = side === "left";
    const tone = care ? "bg-leaf" : "bg-genda";

    return (
        <li>
            <button
                type="button"
                aria-expanded={on}
                onClick={onPick}
                onMouseEnter={onPick}
                className={`group flex w-full cursor-pointer items-center gap-3 py-2.5 text-left sm:gap-4 sm:py-3 ${left ? "lg:flex-row lg:text-right" : "lg:flex-row-reverse lg:text-left"}`}
            >
                <span className="min-w-0 flex-1 lg:flex-none lg:basis-[15rem] xl:basis-[17rem]">
                    <span className={`flex items-baseline gap-2.5 sm:gap-3 ${left ? "lg:flex-row-reverse" : ""}`}>
                        <span className={`font-display text-xs italic tabular-nums transition-colors sm:text-sm ${on ? (care ? "text-leaf" : "text-genda") : "text-neem/35"}`}>
                            {String(n).padStart(2, "0")}
                        </span>
                        <span className={`font-display text-base leading-snug transition-colors sm:text-xl ${on ? "text-neem" : "text-neem/55 group-hover:text-neem/80"}`}>
                            {item.title}
                        </span>
                    </span>
                    <span className={`grid transition-all duration-500 ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
                        <span className="overflow-hidden text-[0.8rem] leading-relaxed text-mitti/70 sm:text-sm">
                            <span className="block pt-1.5 sm:pt-2">{item.text}</span>
                        </span>
                    </span>
                </span>

                {/* leader line, sirf desktop par */}
                <span aria-hidden="true" className="relative hidden h-px min-w-10 flex-1 bg-neem/15 lg:block">
                    {on && (
                        <motion.span
                            initial={{ scaleX: run ? 0 : 1 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: run ? AUTO_MS / 1000 : 0, ease: "linear" }}
                            className={`absolute inset-0 ${tone} ${left ? "origin-left" : "origin-right"}`}
                        />
                    )}
                    <span
                        className={`absolute top-1/2 -translate-y-1/2 rounded-full transition-all duration-300 ${left ? "-right-1" : "-left-1"} ${
                            on ? `h-2.5 w-2.5 ${tone}` : "h-1.5 w-1.5 bg-neem/25"
                        }`}
                    />
                </span>
            </button>
        </li>
    );
}

export default function TwoPaths() {
    const [tab, setTab] = useState<Tab>("care");
    const [active, setActive] = useState(0);
    const [touched, setTouched] = useState(false);
    const [visits, setVisits] = useState(2);

    const care = tab === "care";
    const items: Item[] = care
        ? careItems
        : landscapeServices.map((s, i) => ({ title: s.title, text: s.text, image: buildImages[i % buildImages.length] }));
    const count = items.length;
    const idx = active % count;
    const half = Math.ceil(count / 2);
    const visitDays = visits === 1 ? [2] : [2, 5];

    // jab tak visitor khud kuch select na kare, points apne aap badalte rehte hain
    useEffect(() => {
        if (touched) return;
        const id = window.setInterval(() => setActive((a) => (a + 1) % count), AUTO_MS);
        return () => window.clearInterval(id);
    }, [touched, count]);

    const select = (i: number) => {
        setTouched(true);
        setActive(i);
    };
    const switchTab = (k: Tab) => {
        if (k === tab) return;
        setTab(k);
        setActive(0);
        setTouched(false);
    };

    const label = (it: Item, i: number, side: "left" | "right") => (
        <Label key={it.title} item={it} n={i + 1} on={idx === i} run={!touched} side={side} care={care} onPick={() => select(i)} />
    );

    return (
        <section id="care" className="container-x overflow-hidden py-14 sm:py-24">
            <motion.div {...reveal} className="text-center">
                <svg aria-hidden="true" viewBox="0 0 120 30" fill="none" stroke="currentColor" strokeWidth="1.2" className="mx-auto h-6 w-24 text-leaf sm:h-8 sm:w-32">
                    <path d="M5 20H115M60 20V6M60 12q-14 0-16-9q14-1 16 9M60 12q14 0 16-9q-14-1-16 9" />
                </svg>
                <h2 className="mx-auto mt-3 max-w-3xl text-balance text-[1.7rem] leading-tight min-[400px]:text-3xl sm:mt-4 sm:text-5xl lg:text-6xl">
                    Two kinds of work, <span className="italic text-leaf">matched to what you need</span>
                </h2>

                {/* switch */}
                <div role="tablist" aria-label="Type of work" className="relative mx-auto mt-6 grid w-full max-w-lg grid-cols-2 rounded-full bg-white p-1 shadow-sm sm:mt-10 sm:p-1.5">
                    {tabs.map((t) => (
                        <button
                            key={t.key}
                            type="button"
                            role="tab"
                            aria-selected={tab === t.key}
                            onClick={() => switchTab(t.key)}
                            className="relative cursor-pointer rounded-full px-2 py-2.5 text-center sm:px-3 sm:py-3"
                        >
                            {tab === t.key && <motion.span layoutId="paths-tab" transition={{ type: "spring", stiffness: 380, damping: 32 }} className="absolute inset-0 rounded-full bg-neem" />}
                            <span className={`relative block text-sm font-semibold transition-colors sm:text-base ${tab === t.key ? "text-white" : "text-neem"}`}>{t.label}</span>
                            <span className={`relative block text-[0.7rem] transition-colors sm:text-xs ${tab === t.key ? "text-white/70" : "text-mitti/60"}`}>{t.sub}</span>
                        </button>
                    ))}
                </div>
            </motion.div>

            <AnimatePresence mode="wait" initial={false}>
                <motion.div
                    key={tab}
                    role="tabpanel"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.45, ease }}
                    className="mt-8 sm:mt-16"
                >
                    <p className="mx-auto max-w-xl text-center text-sm text-mitti/75 sm:text-lg">
                        {care
                            ? "Our team visits once or twice a week to keep your garden clean and healthy."
                            : "A one-time project that turns an empty space into a garden you can use."}
                    </p>

                    {/* annotated diagram: labels dono taraf, beech me photo */}
                    <div className="mt-8 grid items-center gap-y-6 sm:mt-10 sm:gap-y-8 lg:mt-14 lg:grid-cols-[1fr_auto_1fr] lg:gap-x-0">
                        <ul className="order-2 lg:order-1">{items.slice(0, half).map((it, i) => label(it, i, "left"))}</ul>

                        <div className="order-1 lg:order-2 lg:w-[22rem] xl:w-[24rem]">
                            <Specimen
                                care={care}
                                item={items[idx]}
                                index={idx}
                                count={count}
                                ring={care ? "Garden care • Every week • Same gardener • " : "Landscaping • One project • Fixed quote • "}
                            />
                        </div>

                        <ul className="order-3 -mt-6 sm:-mt-8 lg:mt-0">{items.slice(half).map((it, j) => label(it, half + j, "right"))}</ul>
                    </div>

                    <div className="mt-8 flex justify-center sm:mt-10">
                        {care ? (
                            <a href="#plans" className="btn-primary cursor-pointer">See plans</a>
                        ) : (
                            <button type="button" onClick={goToForm} className="btn-accent cursor-pointer">Book a free site visit</button>
                        )}
                    </div>

                    {/* neeche ek dark band */}
                    <div className="mt-10 rounded-3xl bg-neem p-5 text-kota sm:mt-14 sm:rounded-[2rem] sm:p-8 lg:p-10">
                        {care ? (
                            <div className="grid items-center gap-5 sm:gap-6 lg:grid-cols-[auto_1fr_auto] lg:gap-10">
                                <div>
                                    <p className="font-display text-xl text-white sm:text-2xl">Your week, taken care of</p>
                                    <p className="mt-1 text-xs text-kota/70 sm:text-sm">
                                        Every {visits === 1 ? "Wednesday" : "Wednesday and Saturday"}, same gardener, same time.
                                    </p>
                                </div>

                                <ul className="flex justify-between gap-0.5 lg:justify-center lg:gap-4">
                                    {days.map((d, i) => {
                                        const on = visitDays.includes(i);
                                        return (
                                            <li key={d} className="flex min-w-0 flex-col items-center gap-1.5 sm:gap-2">
                                                <span
                                                    className={`grid h-8 w-8 place-items-center rounded-full transition-colors duration-500 min-[400px]:h-10 min-[400px]:w-10 sm:h-12 sm:w-12 ${
                                                        on ? "bg-genda text-neem" : "border border-white/20 text-white/40"
                                                    }`}
                                                >
                                                    <AnimatePresence mode="wait" initial={false}>
                                                        {on ? (
                                                            <motion.svg
                                                                key="leaf"
                                                                viewBox="0 0 24 24"
                                                                aria-hidden="true"
                                                                className="h-4 w-4 fill-current sm:h-5 sm:w-5"
                                                                initial={{ scale: 0, rotate: -40 }}
                                                                animate={{ scale: 1, rotate: 0 }}
                                                                exit={{ scale: 0 }}
                                                                transition={{ type: "spring", stiffness: 300, damping: 16 }}
                                                            >
                                                                <path d={LEAF} />
                                                            </motion.svg>
                                                        ) : (
                                                            <motion.span key="dot" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="h-1 w-1 rounded-full bg-current" />
                                                        )}
                                                    </AnimatePresence>
                                                </span>
                                                <span className={`text-[0.65rem] sm:text-xs ${on ? "font-semibold text-white" : "text-kota/55"}`}>
                                                    {d}
                                                    {on && <span className="sr-only"> (visit day)</span>}
                                                </span>
                                            </li>
                                        );
                                    })}
                                </ul>

                                <div role="group" aria-label="Visits per week" className="grid w-full grid-cols-2 rounded-full border border-white/20 p-1 sm:w-fit lg:w-fit">
                                    {[1, 2].map((n) => (
                                        <button
                                            key={n}
                                            type="button"
                                            aria-pressed={visits === n}
                                            onClick={() => setVisits(n)}
                                            className={`cursor-pointer rounded-full px-4 py-2 text-center text-sm font-semibold transition-colors sm:py-1.5 ${visits === n ? "bg-white text-neem" : "text-white/70 hover:text-white"}`}
                                        >
                                            {n} {n === 1 ? "visit" : "visits"}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="grid items-center gap-6 sm:gap-8 lg:grid-cols-[auto_1fr] lg:gap-14">
                                <div>
                                    <p className="font-display text-xl text-white sm:text-2xl">One project, start to finish</p>
                                    <p className="mt-1 text-xs text-kota/70 sm:text-sm">Usually 2 to 6 weeks</p>
                                </div>

                                <ol className="relative grid grid-cols-4">
                                    <span aria-hidden="true" className="absolute left-[12.5%] top-4 h-px w-3/4 bg-white/20 sm:top-5" />
                                    <motion.span
                                        aria-hidden="true"
                                        initial={{ scaleX: 0 }}
                                        animate={{ scaleX: 1 }}
                                        transition={{ duration: 1.8, ease: "easeOut", delay: 0.3 }}
                                        className="absolute left-[12.5%] top-4 h-px w-3/4 origin-left bg-genda sm:top-5"
                                    />
                                    {phases.map((p, i) => (
                                        <li key={p} className="relative flex min-w-0 flex-col items-center text-center">
                                            <motion.span
                                                initial={{ backgroundColor: "rgba(0,0,0,0)" }}
                                                animate={{ backgroundColor: "var(--color-genda, #E5A823)" }}
                                                transition={{ duration: 0.4, delay: 0.3 + i * 0.5 }}
                                                className="grid h-8 w-8 place-items-center rounded-t-full rounded-b-md border border-genda font-display text-xs italic text-neem sm:h-10 sm:w-10 sm:text-sm"
                                            >
                                                {i + 1}
                                            </motion.span>
                                            <span className="mt-2 text-[0.7rem] font-semibold text-white sm:mt-3 sm:text-sm">{p}</span>
                                        </li>
                                    ))}
                                </ol>
                            </div>
                        )}
                    </div>
                </motion.div>
            </AnimatePresence>
        </section>
    );
}