import { HeroSpotlight } from "@/components/HeroSpotlight";
import { BooksCatalog } from "@/components/BooksCatalog";
import { BeyondBooksSection } from "@/components/BeyondBooksSection";
import { AboutSection } from "@/components/AboutSection";

export default function HomePage() {
  return (
    <>
      <HeroSpotlight />
      <BooksCatalog />
      <BeyondBooksSection />
      <AboutSection />
    </>
  );
}
