import Image from "next/image";
import Icon from "@/components/sections/Icon";
import { about, images } from "@/data/site";

export default function About() {
    return (
        <section id="about" className="bg-white py-16 sm:py-28">
            <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <div className="relative aspect-[4/5] w-full max-w-md justify-self-center overflow-hidden rounded-b-3xl rounded-t-[12rem]">
                    <Image src={about.detailTall} alt={about.detailTallAlt} fill sizes="(min-width: 1024px) 448px, 90vw" className="object-cover" />
                </div>

                <div>
                    <p className="font-display text-lg italic text-leaf">{about.label}</p>
                    <h2 className="mt-1 text-4xl text-neem md:text-5xl">{about.title}</h2>
                    {about.text.map((t) => (
                        <p key={t} className="mt-5 max-w-xl text-mitti/80">{t}</p>
                    ))}
                    <ul className="mt-8 grid gap-x-8 gap-y-4 border-t border-neem/10 pt-8 sm:grid-cols-2">
                        {about.points.map((p) => (
                            <li key={p} className="flex gap-3 text-neem">
                                <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-leaf" />
                                {p}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}