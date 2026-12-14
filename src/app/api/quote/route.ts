import { NextResponse } from "next/server";
import { Resend } from "resend";
import { validateQuote, type Quote } from "@/lib/validate";

const serviceLabel = { care: "Garden care", landscaping: "Landscaping", both: "Landscaping + care" };

export async function POST(req: Request) {
    let data: Partial<Quote>;
    try {
        data = await req.json();
    } catch {
        return NextResponse.json({ error: "Invalid request data." }, { status: 400 });
    }

    const errors = validateQuote(data);
    if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 400 });

    const key = process.env.RESEND_API_KEY;
    const to = process.env.QUOTE_TO_EMAIL;
    if (!key || !to) return NextResponse.json({ error: "Email is not set up." }, { status: 500 });

    const q = data as Quote;
    const resend = new Resend(key);
    const { error } = await resend.emails.send({
        from: "Garden website <onboarding@resend.dev>",
        to,
        subject: `New enquiry: ${serviceLabel[q.service]}, ${q.name}`,
        text: [
            `Service: ${serviceLabel[q.service]}${q.plan ? ` (plan: ${q.plan})` : ""}`,
            `Space: ${q.property}, ${q.size}`,
            `Area: ${q.locality}`,
            `Name: ${q.name}`,
            `Phone: ${q.phone}`,
            `Message: ${q.message || "-"}`,
        ].join("\n"),
    });

    if (error) return NextResponse.json({ error: "Email could not be sent." }, { status: 502 });
    return NextResponse.json({ ok: true });
}