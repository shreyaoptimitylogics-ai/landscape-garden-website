import Link from "next/link";
import { areas, site } from "@/data/site";

const explore = [
    { href: "/#care", label: "Services" },
    { href: "/#plans", label: "Care plans" },
    { href: "/#projects", label: "Projects" },
    { href: "/#process", label: "How it works" },
];

const company = [
    { href: "/contact", label: "Contact us" },
    { href: "/quote", label: "Get a quote" },
];

function Column({ title, links }: { title: string; links: typeof explore }) {
    return (
        <nav aria-label={title}>
            <p className="text-sm font-semibold text-white">{title}</p>
            <ul className="mt-4 space-y-3 text-sm">
                {links.map((l) => (
                    <li key={l.href}><Link href={l.href} className="text-white/70 transition-colors hover:text-white">{l.label}</Link></li>
                ))}
            </ul>
        </nav>
    );
}

export default function Footer() {
    const tel = `tel:${site.phone.replace(/[^\d+]/g, "")}`;

    return (
        <footer className="bg-[#14291D] text-white">
            <div className="container-x">
                <div className="grid grid-cols-2 gap-10 py-14 lg:grid-cols-[2fr_1fr_1fr_1.5fr]">
                    <div className="col-span-2 lg:col-span-1">
                        <Link href="/" className="font-display text-2xl">{site.name}</Link>
                        <p className="mt-3 max-w-xs text-sm text-white/70">{site.tagline}</p>
                        <p className="mt-4 max-w-xs text-sm text-white/70">Serving {areas.join(", ")} in {site.city}.</p>
                    </div>

                    <Column title="Explore" links={explore} />
                    <Column title="Company" links={company} />

                    <div className="col-span-2 lg:col-span-1">
                        <p className="text-sm font-semibold">Contact</p>
                        <ul className="mt-4 space-y-3 text-sm text-white/70">
                            <li><a href={tel} className="hover:text-white">{site.phone}</a></li>
                            <li><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
                            <li><a href={`https://wa.me/${site.whatsapp}`} className="hover:text-white">WhatsApp</a></li>
                            <li>Mon to Sat, 8 am to 7 pm</li>
                        </ul>
                    </div>
                </div>

                <p className="border-t border-white/10 py-6 text-sm text-white/60">
                    © {new Date().getFullYear()} {site.name}. All rights reserved.
                </p>
            </div>
        </footer>
    );
}