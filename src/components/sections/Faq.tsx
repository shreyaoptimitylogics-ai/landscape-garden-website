import { faqs, site } from "@/data/site";

export default function Faq() {
    return (
        <section id="faq" className="bg-[#F4F1E8] py-16 sm:py-28">
            <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
                <div>
                    <p className="font-display text-lg italic text-leaf">FAQ</p>
                    <h2 className="mt-1 text-4xl text-neem md:text-5xl">Common questions</h2>
                    <p className="mt-4 text-mitti/80">
                        Still have a question?{" "}
                        <a href={`mailto:${site.email}`} className="font-semibold text-neem underline underline-offset-4">Email us</a>
                    </p>
                </div>

                <div className="border-t border-neem/15">
                    {faqs.map((f, i) => (
                        <details key={f.q} name="faq" open={i === 0} className="group border-b border-neem/15">
                            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold text-neem [&::-webkit-details-marker]:hidden">
                                {f.q}
                                <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-neem/20 transition-transform duration-300 group-open:rotate-45 group-open:bg-neem group-open:text-white">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-4 w-4">
                                        <path d="M12 5v14M5 12h14" />
                                    </svg>
                                </span>
                            </summary>
                            <p className="max-w-2xl pb-6 pr-12 text-mitti/80">{f.a}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}