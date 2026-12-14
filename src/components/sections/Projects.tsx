"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "motion/react";
import Icon from "@/components/sections/Icon";
import QuoteForm from "@/components/sections/QuoteForm";
import { projects } from "@/data/site";

const pad = (x: number) => String(x).padStart(2, "0");

// quote form tak scroll karo aur landscaping select karo
function scrollToQuote() {
    window.dispatchEvent(new CustomEvent("choose-service", { detail: { service: "landscaping" } }));
    document.getElementById("quote")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

// ek project: bada photo, scroll par andar halka parallax
function Project({ p, i, total, onActive, onPlan }: { p: (typeof projects)[number]; i: number; total: number; onActive: (i: number) => void; onPlan: () => void }) {
    const ref = useRef<HTMLElement>(null);
    const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

    useEffect(() => {
        if (inView) onActive(i);
    }, [inView, i, onActive]);

    return (
        <motion.article
            ref={ref}
            id={`project-${i}`}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="scroll-mt-28"
        >
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-neem md:aspect-[16/11]">
                <motion.div style={{ y }} className="absolute inset-x-0 -inset-y-[9%]">
                    <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
                </motion.div>
                <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                <span className="absolute bottom-5 left-5 rounded-full bg-[#F6F1E4]/90 px-4 py-1.5 text-xs font-semibold text-neem backdrop-blur md:bottom-7 md:left-7">
                    {p.tag}
                </span>
            </div>

            <div className="mt-5 flex items-start justify-between gap-6 border-b border-neem/15 pb-8">
                <div>
                    <p className="font-display text-sm italic text-leaf">{pad(i + 1)} / {pad(total)}</p>
                    <h3 className="mt-1 text-2xl text-neem md:text-3xl">{p.title}</h3>
                </div>
                <button type="button" onClick={onPlan} className="hidden shrink-0 cursor-pointer items-center gap-2 rounded-full border border-neem px-5 py-2.5 text-sm font-semibold text-neem transition-colors hover:bg-neem hover:text-white sm:inline-flex">
                    Plan something similar <Icon name="arrow" className="h-4 w-4" />
                </button>
            </div>
        </motion.article>
    );
}

export default function Projects() {
    const [active, setActive] = useState(0);
    const total = projects.length;
    const [showQuote, setShowQuote] = useState(false);

    // form pehli baar khulne ke baad us tak scroll karo
    useEffect(() => {
        if (showQuote) scrollToQuote();
    }, [showQuote]);

    // form page par pehle se hai to seedha wahan jao, warna kholo
    const openQuote = () => {
        if (document.getElementById("quote")) scrollToQuote();
        else setShowQuote(true);
    };

    return (
        <>
            <section id="projects" className="bg-white py-16 sm:py-28">
                <div className="container-x">
                    <div className="max-w-2xl">
                        <p className="font-display text-lg italic text-leaf">Selected projects</p>
                        <h2 className="mt-1 text-4xl text-neem md:text-6xl">Gardens we’ve built</h2>
                        <p className="mt-4 text-mitti/75">Every project starts with a free site visit and a fixed quote.</p>
                    </div>

                    <div className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-[0.8fr_1.7fr] lg:gap-16">
                        {/* left: sticky index */}
                        <aside className="hidden lg:block">
                            <div className="sticky top-28">
                                <p className="font-display text-8xl tabular-nums leading-none text-neem">
                                    {pad(active + 1)}
                                    <span className="text-3xl text-neem/30"> / {pad(total)}</span>
                                </p>
                                <ol className="mt-10 border-l border-neem/15">
                                    {projects.map((p, i) => {
                                        const on = i === active;
                                        return (
                                            <li key={p.id} className="relative">
                                                <span aria-hidden="true" className={`absolute -left-px top-0 w-px bg-leaf transition-all duration-500 ${on ? "h-full" : "h-0"}`} />
                                                <a href={`#project-${i}`} aria-current={on} className={`block py-4 pl-6 transition-all duration-300 ${on ? "translate-x-1" : "opacity-50 hover:opacity-80"}`}>
                                                    <span className="block text-xs font-semibold uppercase tracking-wider text-leaf">{p.tag}</span>
                                                    <span className="mt-0.5 block font-display text-xl leading-snug text-neem">{p.title}</span>
                                                </a>
                                            </li>
                                        );
                                    })}
                                </ol>
                            </div>
                        </aside>

                        {/* right: bade photos */}
                        <div className="space-y-14 md:space-y-20">
                            {projects.map((p, i) => (
                                <Project key={p.id} p={p} i={i} total={total} onActive={setActive} onPlan={openQuote} />
                            ))}

                            <div className="rounded-[2rem] bg-neem p-8 text-center text-kota sm:p-12">
                                <p className="font-display text-3xl text-white md:text-4xl">Have a space in mind?</p>
                                <p className="mx-auto mt-3 max-w-md text-kota/75">Tell us about it. We’ll visit, measure and give you a fixed quote.</p>
                                <button type="button" onClick={openQuote} className="btn-accent mt-7 cursor-pointer">Book a free site visit</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {showQuote && <QuoteForm />}
        </>
    );
}