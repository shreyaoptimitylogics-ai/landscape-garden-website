import Hero from "@/components/sections/Hero";
import TwoPaths from "@/components/sections/TwoPaths";
import CarePlans from "@/components/sections/CarePlans";
import Projects from "@/components/sections/Projects";
import HowItWorks from "@/components/sections/HowItWorks";
import Reviews from "@/components/sections/Reviews";
import ServiceAreas from "@/components/sections/ServiceAreas";
import QuoteForm from "@/components/sections/QuoteForm";

export default function Home() {
    return (
        <main>
            <Hero />
            <TwoPaths />
            <CarePlans />
            <Projects />
            <HowItWorks />
            <Reviews />
            <QuoteForm />
            <ServiceAreas />
        </main>
    );
}