export type Quote = {
    service: "care" | "landscaping" | "both";
    plan?: string;
    property: string;
    size: string;
    locality: string;
    name: string;
    phone: string;
    message?: string;
};

export type QuoteErrors = Partial<Record<keyof Quote, string>>;

export function validateQuote(d: Partial<Quote>): QuoteErrors {
    const errors: QuoteErrors = {};
    if (!d.service || !["care", "landscaping", "both"].includes(d.service)) errors.service = "Choose a service.";
    if (!d.property) errors.property = "Choose the type of space.";
    if (!d.size) errors.size = "Choose the size of the space.";
    if (!d.locality?.trim()) errors.locality = "Enter your neighborhood.";
    if (!d.name || d.name.trim().length < 2) errors.name = "Enter your name.";

    // US number: (512) 555-0143, 512-555-0143, +1 512 555 0143 sab chalte hain
    const digits = (d.phone ?? "").replace(/\D/g, "");
    const us = digits.length === 11 && digits.startsWith("1") ? digits.slice(1) : digits;
    if (!/^[2-9]\d{2}[2-9]\d{6}$/.test(us)) errors.phone = "Enter a 10-digit US phone number.";

    return errors;
}