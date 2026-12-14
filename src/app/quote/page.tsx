import QuoteForm from "@/components/sections/QuoteForm";

export default function QuotePage() {
    // white space below keeps the green form apart from the green footer
    return (
        <main className="bg-white pb-20 pt-20">
            <QuoteForm />
        </main>
    );
}