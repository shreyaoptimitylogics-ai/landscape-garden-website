import ContactForm from "@/components/sections/ContactForm";

export const metadata = { title: "Contact us" };

export default function ContactPage() {
    return (
        <main className="bg-[#F4F1E8] pt-20">
            <ContactForm />
        </main>
    );
}