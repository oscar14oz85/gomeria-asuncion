import { useLenis } from '@/hooks/useLenis';
import { NavPill } from '@/components/NavPill';
import { HeroSection } from '@/sections/HeroSection';
import { TrustBand } from '@/sections/TrustBand';
import { ServicesSection } from '@/sections/ServicesSection';
import { CoverageSection } from '@/sections/CoverageSection';
import { WhyChooseSection } from '@/sections/WhyChooseSection';
import { TestimonialsSection } from '@/sections/TestimonialsSection';
import { FAQSection } from '@/sections/FAQSection';
import { ContactCTASection } from '@/sections/ContactCTASection';
import { Footer } from '@/sections/Footer';

export default function Home() {
  const lenisRef = useLenis();

  return (
    <div className="relative">
      <NavPill lenisRef={lenisRef} />
      <HeroSection />
      <TrustBand />
      <ServicesSection />
      <CoverageSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactCTASection />
      <Footer />
    </div>
  );
}
