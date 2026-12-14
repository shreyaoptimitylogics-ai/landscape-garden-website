"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { animate } from "motion";
import { useReducedMotion } from "motion/react";
import Icon from "@/components/sections/Icon";

type Props = {
    before: string;
    after: string;
    alt: string;
    intro?: boolean;
    priority?: boolean;
    className?: string;
    sizes?: string;
};

export default function BeforeAfter({ before, after, alt, intro = false, priority = false, className = "", sizes = "100vw" }: Props) {
    const reduce = useReducedMotion();
    const [pos, setPos] = useState(intro ? 100 : 50);

    useEffect(() => {
        if (!intro) return;
        if (reduce) { setPos(50); return; }
        const controls = animate(100, 50, { duration: 1.8, delay: 0.5, ease: [0.22, 1, 0.36, 1], onUpdate: setPos });
        return () => controls.stop();
    }, [intro, reduce]);

    return (
        <div className={`relative overflow-hidden select-none ${className}`}>
            <Image src={after} alt={`${alt}, after`} fill sizes={sizes} priority={priority} className="object-cover" />
            <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
                <Image src={before} alt={`${alt}, before`} fill sizes={sizes} priority={priority} className="object-cover" />
            </div>

            <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-neem shadow-lg">
          <Icon name="drag" />
        </span>
            </div>

            <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-mitti/70 px-3 py-1 text-xs text-white">Before</span>
            <span className="pointer-events-none absolute top-4 right-4 rounded-full bg-neem/80 px-3 py-1 text-xs text-white">After</span>

            <input
                type="range" min={0} max={100} value={pos}
                onChange={(e) => setPos(Number(e.target.value))}
                aria-label={`${alt}: compare before and after`}
                className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
            />
        </div>
    );
}