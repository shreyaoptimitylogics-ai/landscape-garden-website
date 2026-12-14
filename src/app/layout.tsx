import type { Metadata, Viewport } from "next";
import { Young_Serif, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { site } from "@/data/site";
import SmoothScroll from "@/components/sections/SmoothScroll";
const display = Young_Serif({ subsets: ["latin"], weight: "400", variable: "--font-young-serif", display: "swap" });
const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--font-hanken", display: "swap" });

export const metadata: Metadata = {
    title: `${site.name} | Garden care and landscaping`,
    description: site.tagline,
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#E9ECE4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={`${display.variable} ${sans.variable}`}>
        <body className="pb-20 md:pb-0">
        <Header />
        <SmoothScroll>
            {children}
        </SmoothScroll>

        <Footer />

        </body>
        </html>
    );
}