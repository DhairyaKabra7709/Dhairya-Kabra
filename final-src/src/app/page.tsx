import { HeroSpotlight } from "@/components/HeroSpotlight";
import { BooksCatalog } from "@/components/BooksCatalog";
import { DestinyUniverseTimeline } from "@/components/DestinyUniverseTimeline";
import { ComingSoonSection } from "@/components/ComingSoonSection";
import { BookGallerySection } from "@/components/BookGallerySection";
import { AboutSection } from "@/components/AboutSection";

export default function HomePage() {
  return (
    <>
      <HeroSpotlight />
      <BooksCatalog />
      <DestinyUniverseTimeline />
      <ComingSoonSection />
      <BookGallerySection />
      <AboutSection />
    </>
  );
}
