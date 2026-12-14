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
    if (!d.locality?.trim()) errors.locality = "Enter your area.";
    if (!d.name || d.name.trim().length < 2) errors.name = "Enter your name.";

    const digits = (d.phone ?? "").replace(/\D/g, "");
    const mobile = digits.length === 12 && digits.startsWith("91") ? digits.slice(2) : digits;
    if (!/^[6-9]\d{9}$/.test(mobile)) errors.phone = "Enter a 10-digit mobile number.";

    return errors;
}