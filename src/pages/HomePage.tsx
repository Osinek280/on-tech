import { AboutSection } from "../components/AboutSection";
import { ContactSection } from "../components/ContactSection";
import { CTASection } from "../components/CTASection";
import { FAQSection } from "../components/FAQSection";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { OfferSection } from "../components/OfferSection";
import { OurOfferSection } from "../components/OurOfferSection";
import { ProcessSection } from "../components/ProcessSection";
import { RealizationsSection } from "../components/RealizationsSection";
import { USPSection } from "../components/USPSection";
import { WhyChooseUs } from "../components/WhyChooseUs";

export function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        {/* <USPSection /> */}
        {/* <OfferSection /> */}
        <OurOfferSection />
        {/* <AboutSection /> */}
        <WhyChooseUs />
        {/* <RealizationsSection /> */}
        {/* <ProcessSection /> */}
        {/* <CTASection /> */}
        <ContactSection />
        {/* <FAQSection /> */}
      </main>
      <Footer />
    </>
  );
}
