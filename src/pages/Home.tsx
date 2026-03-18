import { Hero, Gallery, Roadmap, Stats, Features, Testimonials, CTA, Contact, Products } from "@/components/sections";
import { CustomCursor } from "@/components/features/CustomCursor";
import { config } from "@/config";

export function Home() {
    const { features } = config;

    return (
        <main className="relative selection:bg-[#2563EB] selection:text-white">
            <Hero />
            {features.showStats && <Stats />}
            <Features />
            <Roadmap />
            {features.showProducts && <Products />}
            {features.showGallery && <Gallery />}
            {features.showTestimonials && <Testimonials />}
            <CTA />
            <Contact />
            <CustomCursor />
        </main>
    );
}