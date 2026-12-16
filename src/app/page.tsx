import { AtmosphereShowcase } from "@/components/AtmosphereShowcase";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { LandscapeMushafCinema } from "@/components/LandscapeMushafCinema";
import { Navbar } from "@/components/Navbar";
import { ParallaxGallery } from "@/components/ParallaxGallery";
import { StickyShowcase } from "@/components/StickyShowcase";
import { TrustSection } from "@/components/TrustSection";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#F7F4EC] text-[#151B18] overflow-x-clip">
      <Navbar darkHero />
      <main>
        <HeroSection />
        <AtmosphereShowcase />
        <StickyShowcase />
        <LandscapeMushafCinema />
        <ParallaxGallery />
        <TrustSection />
      </main>
      <Footer />
    </div>
  );
}
