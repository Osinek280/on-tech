import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { ContactSection } from "../components/ContactSection";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { OurOfferSection } from "../components/OurOfferSection";
import { WhyChooseUs } from "../components/WhyChooseUs";

export function HomePage() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash === "#kontakt") {
      const el = document.querySelector("#kontakt");
      el?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [location.pathname, location.hash]);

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
