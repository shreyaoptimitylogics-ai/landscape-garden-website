"use client";

type Props = {
    service: "care" | "landscaping" | "both";
    plan?: string;
    className?: string;
    children: React.ReactNode;
};

export default function ChooseLink({ service, plan, className, children }: Props) {
    return (
        <a
            href="#quote"
            className={className}
            onClick={() => window.dispatchEvent(new CustomEvent("choose-service", { detail: { service, plan } }))}
        >
            {children}
        </a>
    );
}