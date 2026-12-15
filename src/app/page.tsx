import Hero from "@/components/sections/Hero";
import TwoPaths from "@/components/sections/TwoPaths";
import About from "@/components/sections/About";
import Faq from "@/components/sections/Faq";
import CarePlans from "@/components/sections/CarePlans";
import Projects from "@/components/sections/Projects";
import HowItWorks from "@/components/sections/HowItWorks";
import Reviews from "@/components/sections/Reviews";
import QuoteForm from "@/components/sections/QuoteForm";
import ServiceAreas from "@/components/sections/ServiceAreas";

export default function Home() {
    return (
        <main>
            <Hero />
            <About />
            <TwoPaths />
            <CarePlans />
            <Projects />
            <HowItWorks />
            <Reviews />
            <Faq />
            <QuoteForm />
            <ServiceAreas />
        </main>
    );
}