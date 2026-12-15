"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import Icon from "@/components/sections/Icon";
import { site } from "@/data/site";
import { useLenis } from "lenis/react";

const links = [
    { href: "/#about", label: "About" },
    { href: "/#care", label: "Services" },
    { href: "/#plans", label: "Plans" },
    { href: "/#projects", label: "Projects" },
    { href: "/#process", label: "How it works" },
    { href: "/#faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
];

export default function Header() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    const lenis = useLenis();

    // scrolls to a home page section through Lenis
    const goTo = (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
        setOpen(false);
        const id = href.split("#")[1];
        if (!id) return; // normal page link, such as /contact
        e.preventDefault();

        const target = pathname === "/" ? document.getElementById(id) : null;
        if (!target) {
            window.location.assign(href);
            return;
        }
        // small wait so the mobile menu can start closing
        window.setTimeout(() => {
            if (lenis) lenis.scrollTo(target, { offset: -64, duration: 1.2 });
            else target.scrollIntoView({ behavior: "smooth" });
        }, 50);
    };
    const tel = `tel:${site.phone.replace(/[^\d+]/g, "")}`;

    // logo: goes to home, or scrolls to the top if already there
    const goHome = () => {
        setOpen(false);
        if (pathname === "/") window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <header className="sticky top-0 z-40 border-b border-neem/10 bg-kota/85 backdrop-blur">
            <div className="container-x flex h-16 items-center justify-between gap-3">
                <Link href="/" onClick={goHome} className="flex min-w-0 items-center gap-2 font-display text-lg text-neem sm:text-xl">
                    <img src="/images/logo.png" alt="" width={40} height={40} className="h-9 w-9 shrink-0 sm:h-10 sm:w-10" />
                    <span className="truncate">{site.name}</span>
                </Link>

                <nav className="hidden items-center gap-3 whitespace-nowrap text-sm lg:flex xl:gap-7">
                    {links.map((l) => (
                        <Link key={l.href} href={l.href} onClick={goTo(l.href)} className="text-mitti/80 transition-colors hover:text-neem">{l.label}</Link>
                    ))}
                </nav>

                <div className="hidden shrink-0 items-center gap-2 whitespace-nowrap lg:flex">
                    <a href="/#quote" onClick={goTo("/#quote")} className="btn-accent">
                        Get a free quote
                    </a>
                </div>

                <button
                    type="button"
                    onClick={() => setOpen(!open)}
                    aria-expanded={open}
                    aria-label={open ? "Close menu" : "Open menu"}
                    className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-full text-neem lg:hidden"
                >
                    <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
                </button>
            </div>

            <AnimatePresence>
                {open && (
                    <motion.nav
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden border-t border-neem/10 lg:hidden"
                    >
                        {/* chhoti height wali screen par menu scroll hota hai */}
                        <div className="container-x flex max-h-[calc(100svh-4rem)] flex-col overflow-y-auto py-3">
                            {links.map((l) => (
                                <Link key={l.href} href={l.href} onClick={goTo(l.href)} className="py-3 text-lg text-neem">{l.label}</Link>
                            ))}
                            <div className="mt-3 grid gap-2 pb-2 min-[400px]:grid-cols-2 sm:flex">
                                <a
                                    href="/#quote"
                                    onClick={goTo("/#quote")}
                                    className="btn-accent justify-center"
                                >
                                    Get a free quote
                                </a>
                            </div>
                        </div>
                    </motion.nav>
                )}
            </AnimatePresence>
        </header>
    );
}