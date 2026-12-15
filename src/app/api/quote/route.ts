// app/api/quote/route.ts (DEMO: koi email nahi jati)
import { NextResponse } from "next/server";
import { validateQuote, type Quote } from "@/lib/validate";

export async function POST(req: Request) {
    let body: Partial<Quote>;
    try {
        body = await req.json();
    } catch {
        return NextResponse.json({ error: "Invalid request." }, { status: 400 });
    }

    const errors = validateQuote(body);
    if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

    return NextResponse.json({ ok: true });
}