"use client";

import { useEffect, useRef, useState } from "react";
import { Lora } from "next/font/google";
import Icon from "@/components/sections/Icon";
import { reviews } from "@/data/site";

const hand = Lora({ subsets: ["latin"], weight: "500", style: "italic" });

const initials = (name: string) => name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

// Writes the text letter by letter with a pen, once it scrolls into view
function Handwritten({ text, delay = 0 }: { text: string; delay?: number }) {
    const ref = useRef<HTMLSpanElement>(null);
    const [count, setCount] = useState(0);
    const full = text;

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            setCount(full.length);
            return;
        }
        let timer: number;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                observer.disconnect();
                let n = 0;
                const write = () => {
                    setCount(++n);
                    // small pause after a full stop, like a real hand
                    if (n < full.length) timer = window.setTimeout(write, full[n - 1] === "." ? 350 : 55);
                };
                timer = window.setTimeout(write, delay);
            },
            { threshold: 0.6 },
        );
        observer.observe(el);
        return () => {
            observer.disconnect();
            window.clearTimeout(timer);
        };
    }, [full, delay]);

    const writing = count > 0 && count < full.length;

    return (
        <span ref={ref}>
            {/* text DOM me sirf ek baar hai: likha hua hissa + abhi na likha hua (chhupa hua) hissa */}
            <span>
                {full.slice(0, count)}
                {writing && (
                    <span aria-hidden="true" className="relative inline-block w-0 align-baseline">
                        <svg viewBox="0 0 24 24" className="absolute bottom-0 left-0 h-6 w-6 max-w-none origin-bottom-left animate-pulse sm:h-9 sm:w-9">
                            <path fill="#5C8A3A" d="M6 18C5 9 11 3 22 2c0 11-6 17-16 16Z" />
                            <path fill="none" stroke="#1F3D2B" strokeWidth="1.4" strokeLinecap="round" d="M1 23 17 7" />
                        </svg>
                    </span>
                )}
                {/* unwritten text holds the space so nothing jumps */}
                <span className="opacity-0">{full.slice(count)}</span>
            </span>
        </span>
    );
}

export default function Reviews() {
    const [index, setIndex] = useState(0);
    const [paused, setPaused] = useState(false);
    const [inView, setInView] = useState(false);
    const card = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = card.current;
        if (!el) return;
        // mobile par card lamba hota hai, isliye threshold kam
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.25 });
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const total = reviews.length;
    const r = reviews[index];
    const image = "image" in r ? (r.image as string | undefined) : undefined;
    const go = (step: number) => setIndex((i) => (i + step + total) % total);
    // writing time plus a few seconds to read
    const duration = r.text.length * 60 + 3500;

    return (
        <section className="overflow-hidden bg-white py-14 sm:py-24">
            <style>{`@keyframes review-progress { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
            <div className="container-x">
                <h2 className="text-balance text-3xl sm:text-4xl md:text-5xl">What our customers say</h2>

                <div
                    ref={card}
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                    onTouchStart={() => setPaused(true)}
                    onTouchEnd={() => setPaused(false)}
                    className="mt-8 grid overflow-hidden rounded-2xl border border-[#1F3D2B]/10 bg-white shadow-2xl shadow-[#1F3D2B]/10 sm:mt-12 sm:rounded-3xl md:grid-cols-[5fr_7fr]"
                >
                    <div className="relative h-56 bg-[#EEF2E6] sm:h-72 md:h-auto md:min-h-[28rem]">
                        {image ? (
                            <img key={image} src={image} alt={`${r.name}, ${r.type} customer`} className="absolute inset-0 h-full w-full object-cover object-top" />
                        ) : (
                            <span aria-hidden className="absolute inset-0 grid place-items-center text-6xl font-bold text-[#1F3D2B]/30 sm:text-7xl">
                                {initials(r.name)}
                            </span>
                        )}
                    </div>

                    <div className="flex min-w-0 flex-col p-5 sm:p-7 md:p-10">
                        <div className="flex gap-1.5 sm:gap-2">
                            {reviews.map((item, i) => (
                                <button key={item.name} type="button" aria-label={`Show review ${i + 1}`} aria-current={i === index} onClick={() => setIndex(i)} className="flex-1 py-2.5">
                                    <span className="block h-1 overflow-hidden rounded-full bg-[#1F3D2B]/15">
                                        {i < index && <span className="block h-full bg-[#1F3D2B]" />}
                                        {i === index && inView && (
                                            <span
                                                className="block h-full origin-left bg-[#E8A317] motion-reduce:!animate-none"
                                                style={{ animation: `review-progress ${duration}ms linear forwards`, animationPlayState: paused ? "paused" : "running" }}
                                                onAnimationEnd={() => go(1)}
                                            />
                                        )}
                                    </span>
                                </button>
                            ))}
                        </div>

                        <span aria-hidden className="mt-5 h-8 font-serif text-5xl leading-none text-[#E8A317]/60 sm:mt-8 sm:h-10 sm:text-7xl">“</span>

                        <blockquote className={`mb-6 mt-2 min-h-[9.5rem] text-lg leading-relaxed text-[#1F3D2B] sm:mb-8 sm:mt-3 sm:min-h-[11rem] sm:text-2xl md:text-3xl md:leading-relaxed ${hand.className}`}>
                            <Handwritten key={index} text={r.text} />
                        </blockquote>

                        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-3 border-t border-[#1F3D2B]/10 pt-4 sm:gap-x-4 sm:pt-5">
                            <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#1F3D2B] text-xs font-bold text-[#E8A317] sm:h-11 sm:w-11 sm:text-sm">
                                {initials(r.name)}
                            </span>
                            <div className="min-w-0 flex-1 basis-32">
                                <p className="truncate font-semibold text-[#1F3D2B]">{r.name}</p>
                                <p className="text-xs text-[#1F3D2B]/70 sm:text-sm">Service: {r.type}</p>
                            </div>
                            <div className="ml-auto flex gap-2">
                                <button type="button" aria-label="Previous review" onClick={() => go(-1)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#1F3D2B]/20 text-[#1F3D2B] transition-colors hover:bg-[#EEF2E6] sm:h-11 sm:w-11">
                                    <Icon name="arrow" className="h-5 w-5 rotate-180" />
                                </button>
                                <button type="button" aria-label="Next review" onClick={() => go(1)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#1F3D2B] text-white transition-opacity hover:opacity-85 sm:h-11 sm:w-11">
                                    <Icon name="arrow" className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}