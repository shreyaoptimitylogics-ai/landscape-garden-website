"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const tabs = {
    care: {
        label: "Garden care",
        sub: "Every week",
        steps: ["Choose a plan or give us a call", "On the first visit, we see the garden and fix your visit days", "Our team comes on the same days every week", "You get photos on WhatsApp after every visit"],
    },
    landscaping: {
        label: "Landscaping",
        sub: "One-time project",
        steps: ["Free site visit", "Design plan and plant list", "Fixed quote with no hidden costs", "Work begins, with weekly updates", "Handover, with an optional care plan"],
    },
};
type Tab = keyof typeof tabs;

const ease = [0.22, 1, 0.36, 1] as const;
const LEAF = "M12 2C19 7 20 15 12 22C4 15 5 7 12 2Z";
const STEP = 0.55; // har step ke beech ka gap (seconds)

// aakhri step par phool, baaki par patta
function Bud({ flower }: { flower: boolean }) {
    return (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 text-[#12241A]">
            {flower ? (
                <g fill="currentColor">
                    {[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="12" cy="6.5" rx="2.8" ry="4.5" transform={`rotate(${a} 12 12)`} />)}
                    <circle cx="12" cy="12" r="2.2" fill="#E5A823" />
                </g>
            ) : (
                <path d={LEAF} fill="currentColor" />
            )}
        </svg>
    );
}

export default function HowItWorks() {
    const [tab, setTab] = useState<Tab>("care");
    const steps = tabs[tab].steps;

    return (
        <section id="process" className="relative overflow-hidden bg-[#12241A] py-16 text-kota sm:py-28">
            <div className="container-x">
                <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
                    <div>
                        <p className="font-display text-lg italic text-genda">Simple and clear</p>
                        <h2 className="mt-1 text-4xl text-white md:text-6xl">How it works</h2>
                    </div>

                    <div role="tablist" aria-label="Type of work" className="grid w-full max-w-sm grid-cols-2 rounded-full border border-white/15 p-1.5 md:w-auto">
                        {(Object.keys(tabs) as Tab[]).map((t) => (
                            <button
                                key={t}
                                type="button"
                                role="tab"
                                aria-selected={tab === t}
                                onClick={() => setTab(t)}
                                className="relative cursor-pointer rounded-full px-5 py-2.5 text-center"
                            >
                                {tab === t && <motion.span layoutId="how-pill" className="absolute inset-0 rounded-full bg-genda" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />}
                                <span className={`relative block text-sm font-semibold ${tab === t ? "text-[#12241A]" : "text-white"}`}>{tabs[t].label}</span>
                                <span className={`relative block text-xs ${tab === t ? "text-[#12241A]/70" : "text-kota/55"}`}>{tabs[t].sub}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    <motion.ol
                        key={tab}
                        role="tabpanel"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className={`mt-14 grid gap-10 md:mt-20 md:gap-6 ${steps.length === 4 ? "md:grid-cols-4" : "md:grid-cols-5"}`}
                    >
                        {steps.map((s, i) => {
                            const last = i === steps.length - 1;
                            const delay = i * STEP;
                            return (
                                <li key={s} className="relative flex gap-5 md:flex-col md:gap-7">
                                    {/* bel: agle step tak badhti hai */}
                                    {!last && (
                                        <>
                                            <motion.span aria-hidden="true" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: STEP, delay: delay + 0.2, ease: "linear" }}
                                                         className="absolute left-5 top-12 -bottom-10 w-px origin-top bg-genda/70 md:hidden" />
                                            <motion.span aria-hidden="true" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: STEP, delay: delay + 0.2, ease: "linear" }}
                                                         className="absolute left-12 top-5 hidden h-px w-[calc(100%-1.5rem)] origin-left bg-genda/70 md:block" />
                                        </>
                                    )}
                                    <span aria-hidden="true" className="absolute left-5 top-12 -bottom-10 w-px bg-white/10 md:hidden" />
                                    <span aria-hidden="true" className="absolute left-12 top-5 hidden h-px w-[calc(100%-1.5rem)] bg-white/10 md:block" style={{ display: last ? "none" : undefined }} />

                                    {/* node */}
                                    <motion.span
                                        initial={{ scale: 0, rotate: -50 }}
                                        whileInView={{ scale: 1, rotate: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ type: "spring", stiffness: 260, damping: 15, delay }}
                                        className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full bg-genda ${last ? "shadow-[0_0_0_6px_rgba(229,168,35,0.2)]" : ""}`}
                                    >
                                        <Bud flower={last} />
                                    </motion.span>

                                    <motion.div
                                        initial={{ opacity: 0, y: 24 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.7, delay: delay + 0.15, ease }}
                                    >
                                        <p className="font-display text-sm italic text-genda">Step {String(i + 1).padStart(2, "0")}</p>
                                        <p className="mt-2 text-lg leading-snug text-white">{s}</p>
                                    </motion.div>
                                </li>
                            );
                        })}
                    </motion.ol>
                </AnimatePresence>
            </div>
        </section>
    );
}