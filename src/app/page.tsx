import { AtmosphereShowcase } from "@/components/AtmosphereShowcase";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { IbadahGuideShowcase } from "@/components/IbadahGuideShowcase";
import { LandscapeMushafCinema } from "@/components/LandscapeMushafCinema";
import { Navbar } from "@/components/Navbar";
import { NisaAiShowcase } from "@/components/NisaAiShowcase";
import { ParallaxGallery } from "@/components/ParallaxGallery";
import { StickyShowcase } from "@/components/StickyShowcase";
import { TrustSection } from "@/components/TrustSection";
import { assetPath } from "@/lib/asset";

export default function HomePage() {
  return (
    <div
      className="min-h-screen bg-[#F7F4EC] text-[#151B18] overflow-x-clip bg-cover bg-fixed bg-center"
      style={{
        backgroundImage: `url(${assetPath("/assets/parchment-luxury-bg.png")})`,
      }}
    >
      <Navbar darkHero />
      <main>
        <HeroSection />
        <AtmosphereShowcase />
        <StickyShowcase />
        <LandscapeMushafCinema />
        <NisaAiShowcase />
        <IbadahGuideShowcase />
        <ParallaxGallery />
        <TrustSection />
      </main>
      <Footer />
    </div>
  );
}
