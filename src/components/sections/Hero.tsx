"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import Icon from "@/components/sections/Icon";
import { areas, images, site } from "@/data/site";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const LEAF = "M12 2C19 7 20 15 12 22C4 15 5 7 12 2Z";

// [left %, size px, duration s, delay s]
const leaves = [
    [6, 18, 13, 0], [15, 14, 16, 3], [22, 12, 17, 4], [30, 20, 14, 1],
    [41, 15, 15, 8], [50, 13, 18, 5], [58, 11, 19, 2], [65, 17, 14, 7],
    [73, 20, 14, 6], [80, 12, 16, 2], [88, 13, 16, 10], [95, 16, 18, 3],
];

// Different natural leaf colours
const leafColors = [
    "#526B45", "#8A9A5B", "#B5A66A", "#D99A38", "#C87945", "#E5B65C",
    "#71865A", "#A7B58A", "#657C45", "#D49A56", "#879B69", "#B77A4B",
];

function Seal({ className = "" }: { className?: string }) {
    return (
        <svg viewBox="0 0 120 120" aria-hidden="true" className={className}>
            <circle cx="60" cy="60" r="59" className="fill-white" />
            <path id="seal-ring" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" fill="none" />
            <text className="fill-neem text-[10px] font-semibold">
                <textPath href="#seal-ring" textLength="278" lengthAdjust="spacing">
                    Free site visit • Fixed quote • No surprises •
                </textPath>
            </text>
            <circle cx="60" cy="60" r="27" className="fill-genda" />
            <path d={LEAF} transform="translate(42 42) scale(1.5)" className="fill-neem" />
        </svg>
    );
}

export default function Hero() {
    const ref = useRef<HTMLElement>(null);
    const reduce = useReducedMotion();
    const still = useMotionValue(1);
    const [wide, setWide] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia("(min-width: 1024px)");
        const set = () => setWide(mq.matches);
        set();
        mq.addEventListener("change", set);
        return () => mq.removeEventListener("change", set);
    }, []);

    const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
    const p = reduce ? still : scrollYProgress;

    // 1) Image box: starts as the arch, grows to full screen
    const grow = useTransform(p, (v) => clamp((v - 0.08) / 0.5));
    const [aTop, aRight, aBottom, aLeft, aRadius] = wide ? [8, 7, 8, 55, 19] : [57, 14, 3, 14, 36];

    const boxTop = useTransform(grow, (t) => `${mix(aTop, 0, t)}%`);
    const boxRight = useTransform(grow, (t) => `${mix(aRight, 0, t)}%`);
    const boxBottom = useTransform(grow, (t) => `${mix(aBottom, 0, t)}%`);
    const boxLeft = useTransform(grow, (t) => `${mix(aLeft, 0, t)}%`);
    const boxRadius = useTransform(grow, (t) => {
        const r = mix(aRadius, 0, t);
        const b = mix(24, 0, t);
        return `${r}vw ${r}vw ${b}px ${b}px`;
    });

    // Dark shade only on the final full-screen image
    const shade = useTransform(p, [0.45, 0.65], [0, 1]);

    // 2) Intro text moves upward
    const introOpacity = useTransform(p, [0.04, 0.24], [1, 0]);
    const introY = useTransform(p, [0.04, 0.24], [0, -60]);
    const introVis = useTransform(p, (v) => (v < 0.25 ? "visible" : "hidden"));

    // 3) Heading and cards appear one by one
    const line1 = useTransform(p, [0.56, 0.7], ["110%", "0%"]);
    const line2 = useTransform(p, [0.64, 0.78], ["110%", "0%"]);
    const cardsOpacity = useTransform(p, [0.76, 0.9], [0, 1]);
    const cardsY = useTransform(p, [0.76, 0.9], [40, 0]);
    const outroVis = useTransform(p, (v) => (v > 0.55 ? "visible" : "hidden"));

    // Seal rotation and final image frame
    const spin = useTransform(p, [0, 1], [0, 540]);
    const frameOpacity = useTransform(p, [0.55, 0.72], [0, 1]);
    const frameScale = useTransform(p, [0.55, 0.78], [1.08, 1]);

    // Butterflies and leaves fade before the final image
    const decor = useTransform(p, [0.35, 0.55], [1, 0]);

    const card = "group flex cursor-pointer items-center justify-between gap-4 rounded-lg px-2 py-2.5 max-sm:justify-center max-sm:text-center sm:rounded-2xl sm:p-5";

    return (
        <section ref={ref} className="relative h-[280vh] bg-[#E9ECE4]">
            <h1 className="sr-only">Harit Gardens: garden care and landscaping</h1>

            <div className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden">
                {/* Hero image: fills the arch, then grows to full screen */}
                <motion.div
                    style={{ top: boxTop, right: boxRight, bottom: boxBottom, left: boxLeft, borderRadius: boxRadius }}
                    className="absolute overflow-hidden bg-[#E9ECE4]"
                >
                    <Image src={images.hero} alt={images.heroAlt} fill priority quality={100} sizes="100vw" className="object-cover object-center" />
                    <motion.div style={{ opacity: shade }} className="pointer-events-none absolute inset-0">
                        {/* image dimness: raise or lower 35 */}
                        <div className="absolute inset-0 bg-black/35" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 via-45% to-transparent" />
                        <div className="absolute inset-0 bg-gradient-to-r from-black/45 to-transparent to-60%" />
                    </motion.div>
                </motion.div>

                {/* First image: arch outline, leaves and rotating seal */}
                <motion.div aria-hidden="true" style={{ opacity: introOpacity }} className="pointer-events-none absolute inset-0">
                    <div className="absolute bottom-[1.5%] left-[11%] right-[11%] top-[55.5%] rounded-b-[36px] rounded-t-[999px] border border-neem/40 lg:bottom-[5%] lg:left-[53%] lg:right-[5%] lg:top-[5%]" />
                    {[
                        "left-[6%] top-[68%] -rotate-45 lg:left-[51%] lg:top-[58%]",
                        "right-[5%] top-[62%] rotate-45 lg:right-[3.5%] lg:top-[26%]",
                    ].map((pos) => (
                        <svg key={pos} viewBox="0 0 24 24" className={`absolute h-9 w-9 fill-neem lg:h-14 lg:w-14 ${pos}`}>
                            <path d={LEAF} />
                            <path d="M12 5V23" stroke="#E9ECE4" strokeWidth="0.8" />
                        </svg>
                    ))}
                    <motion.div style={{ rotate: spin }} className="absolute bottom-[5%] left-[5%] h-20 w-20 drop-shadow-xl lg:bottom-[11%] lg:left-[50.5%] lg:h-32 lg:w-32">
                        <Seal className="h-full w-full" />
                    </motion.div>
                </motion.div>

                {/* Final image: frame and seal */}
                <motion.div aria-hidden="true" style={{ opacity: frameOpacity }} className="pointer-events-none absolute inset-0">
                    <motion.div style={{ scale: frameScale }} className="absolute inset-5 hidden rounded-[28px] border border-white/50 sm:block" />
                    <motion.div style={{ rotate: spin }} className="absolute right-7 top-7 h-20 w-20 sm:right-12 sm:top-12 lg:h-32 lg:w-32">
                        <Seal className="h-full w-full" />
                    </motion.div>
                </motion.div>

                {/* Falling leaves with multiple natural colours */}
                {!reduce && (
                    <motion.div aria-hidden="true" style={{ opacity: decor }} className="pointer-events-none absolute inset-0 overflow-hidden">
                        <style>{`
                            @keyframes leaf-fall {
                                0% { transform: translate(0, -10vh) rotate(0); opacity: 0; }
                                10% { opacity: .85; }
                                90% { opacity: .85; }
                                100% { transform: translate(60px, 105vh) rotate(420deg); opacity: 0; }
                            }
                        `}</style>
                        {leaves.map(([left, size, time, delay], i) => (
                            <svg
                                key={left}
                                viewBox="0 0 24 24"
                                className="absolute top-0 opacity-0"
                                style={{ left: `${left}%`, width: size, height: size, fill: leafColors[i % leafColors.length], animation: `leaf-fall ${time}s linear ${delay}s infinite` }}
                            >
                                <path d={LEAF} />
                            </svg>
                        ))}
                    </motion.div>
                )}

                <style>{`
                    @keyframes sway { 50% { transform: rotate(5deg); } }
                    @keyframes flap { 50% { transform: scaleX(.35); } }
                    @keyframes fly {
                        33% { transform: translate(50px, -35px); }
                        66% { transform: translate(-25px, -60px); }
                    }
                    @media (prefers-reduced-motion: reduce) {
                        .live { animation: none !important; }
                    }
                `}</style>

                {/* Swaying plants: first image, desktop only */}
                <motion.div aria-hidden="true" style={{ opacity: introOpacity }} className="pointer-events-none absolute bottom-0 left-0 hidden origin-bottom-left scale-[.6] items-end gap-1 pl-4 lg:flex">
                    {[110, 160, 85, 130, 70].map((h, i) => (
                        <svg key={h} viewBox="0 0 40 120" width={h / 3} height={h} className="live origin-bottom text-neem/70" style={{ animation: `sway ${4 + i * 0.6}s ease-in-out infinite` }}>
                            <path d="M20 120V15" stroke="currentColor" strokeWidth="2" />
                            {[20, 45, 70, 92].map((y) => (
                                <path
                                    key={y}
                                    fill="currentColor"
                                    d={`M20 ${y + 14}C6 ${y + 12} 2 ${y} 3 ${y - 6}C14 ${y - 4} 20 ${y + 4} 20 ${y + 14}C20 ${y + 4} 26 ${y - 4} 37 ${y - 6}C38 ${y} 34 ${y + 12} 20 ${y + 14}Z`}
                                />
                            ))}
                            <circle cx="20" cy="12" r="7" className="fill-genda" />
                        </svg>
                    ))}
                </motion.div>

                <motion.div style={{ opacity: decor }} className="pointer-events-none absolute inset-0 z-20">
                    {/* Butterflies on both images */}
                    {[
                        ["left-[44%] top-[22%]", "#F4A21E"],
                        ["right-[12%] top-[48%]", "#E8578B"],
                        ["left-[12%] top-[40%]", "#7C6CE0"],
                        ["right-[30%] top-[14%]", "#2FB7C9"],
                    ].map(([pos, color], i) => (
                        <div key={pos} aria-hidden="true" className={`live pointer-events-none absolute z-20 ${pos}`} style={{ animation: `fly ${9 + i * 2}s ease-in-out ${-i * 2}s infinite` }}>
                            <svg viewBox="0 0 40 30" className="live h-6 w-8 drop-shadow lg:h-8 lg:w-10" fill={color} style={{ animation: "flap .45s ease-in-out infinite" }}>
                                <path d="M20 15C14 0 0 0 3 9C5 16 14 16 20 15C12 18 7 28 14 28C18 28 20 20 20 15C20 20 22 28 26 28C33 28 28 18 20 15C26 16 35 16 37 9C40 0 26 0 20 15Z" />
                            </svg>
                        </div>
                    ))}
                </motion.div>

                {/* Scroll progress */}
                <motion.div aria-hidden="true" style={{ scaleX: p }} className="absolute inset-x-0 top-0 z-30 h-1 origin-left bg-genda" />

                {/* Intro */}
                <motion.div
                    style={{ opacity: introOpacity, y: introY, visibility: introVis }}
                    className="absolute inset-x-0 top-0 px-5 pt-8 text-center sm:px-8 lg:bottom-0 lg:right-1/2 lg:flex lg:flex-col lg:justify-center lg:pb-24 lg:pl-[6vw] lg:pt-0 lg:text-left"
                >
                    <p className="text-sm font-medium text-neem">Garden care and landscaping in {site.city}</p>
                    <p className="mt-4 font-display text-[clamp(2.25rem,5.5vw,5.25rem)] leading-[1.03] tracking-tight text-neem">
                        Every home deserves a <span className="italic">garden.</span>
                    </p>
                    <p className="mx-auto mt-5 max-w-md text-sm text-mitti/75 sm:text-lg lg:mx-0">
                        Weekly care for the garden you have. Design and build for the one you want.
                    </p>

                    <div className="mt-5 flex flex-wrap justify-center gap-2 text-sm sm:text-base lg:mt-7 lg:justify-start">
                        <a
                            href="#quote"
                            onClick={(e) => {
                                e.preventDefault();
                                document.getElementById("quote")?.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="btn-accent max-sm:!rounded-lg max-sm:!px-4 max-sm:!py-2"
                        >
                            Get a free quote
                        </a>
                        <a href="#plans" className="btn-ghost max-sm:!rounded-lg max-sm:!px-4 max-sm:!py-2">View care plans</a>
                    </div>

                    {/* highlights: desktop only, so small screens stay clean */}
                    <ul className="mt-7 hidden max-w-lg grid-cols-3 divide-x divide-neem/15 border-t border-neem/15 pt-5 lg:grid">
                        {[
                            ["Free", "site visit and fixed quote"],
                            ["1 or 2", "care visits every week"],
                            [String(areas.length), `areas covered in ${site.city}`],
                        ].map(([big, small]) => (
                            <li key={small} className="px-4 first:pl-0">
                                <span className="block font-display text-3xl text-neem">{big}</span>
                                <span className="mt-1 block text-sm text-mitti/70">{small}</span>
                            </li>
                        ))}
                    </ul>

                </motion.div>

                {/* Outro */}
                <motion.div style={{ visibility: outroVis }} className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-8 lg:p-14">
                    <motion.p style={{ opacity: cardsOpacity }} className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                        <span className="h-px w-8 bg-genda" />
                        {site.name}, {site.city}
                    </motion.p>
                    <p className="font-display text-[clamp(2rem,4.8vw,4.5rem)] leading-[1.08] text-white">
                        <span className="block overflow-hidden pb-1">
                            <motion.span style={{ y: line1 }} className="block">Care for the garden you have.</motion.span>
                        </span>
                        <span className="block overflow-hidden pb-1">
                            <motion.span style={{ y: line2 }} className="block italic">Or build a new one.</motion.span>
                        </span>
                    </p>

                    <motion.p style={{ opacity: cardsOpacity, y: cardsY }} className="mt-3 max-w-xl text-sm text-white/85 sm:text-lg">
                        {site.tagline}
                    </motion.p>

                    <motion.div style={{ opacity: cardsOpacity, y: cardsY }} className="mt-5 grid max-w-3xl grid-cols-2 gap-2 sm:mt-6 sm:gap-3">
                        <a href="#plans" className={`${card} border border-white/25 bg-white/10 text-white backdrop-blur-md hover:bg-white/20`}>
                            <span>
                                <span className="block whitespace-nowrap text-xs font-semibold sm:whitespace-normal sm:font-display sm:text-xl sm:font-normal">Regular garden care</span>
                                <span className="hidden text-sm text-white/70 sm:inline">1 or 2 visits a week</span>
                            </span>
                            <Icon name="arrow" className="hidden h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 sm:block" />
                        </a>

                        <Link href="/#landscaping" className={`${card} bg-genda text-left text-mitti hover:brightness-105`}>
                            <span>
                                <span className="block whitespace-nowrap text-xs font-semibold sm:whitespace-normal sm:font-display sm:text-xl sm:font-normal">Build a new garden</span>
                                <span className="hidden text-sm text-mitti/70 sm:inline">Free site visit and fixed quote</span>
                            </span>
                            <Icon name="arrow" className="hidden h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1 sm:block" />
                        </Link>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}