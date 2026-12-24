import AnnouncementBar from "@/components/AnnouncementBar";
import HeroSection from "@/components/HeroSection";
import TrustSection from "@/components/TrustSection";
import WhoForSection from "@/components/WhoForSection";
import ProblemSection from "@/components/ProblemSection";
import ProofSection from "@/components/ProofSection";
import ServicesSection from "@/components/ServicesSection";
import MidPageCtaSection from "@/components/MidPageCtaSection";
import InquiryFormSection from "@/components/InquiryFormSection";
import WhyMeSection from "@/components/WhyMeSection";
import AboutSection from "@/components/AboutSection";
import ResultsSection from "@/components/ResultsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FaqSection from "@/components/FaqSection";
import FinalCtaSection from "@/components/FinalCtaSection";
import FooterSection from "@/components/FooterSection";
import SEO from "@/components/SEO";

const Index = () => {
  return (
    <main>
      <SEO
        title="Operations & AI Consulting | Beth Frankos"
        description="Operations consulting, workflow automation, and practical AI for small businesses. Reduce bottlenecks with Beth Frankos. Book an Operations Audit."
        path="/"
      />
      <AnnouncementBar />
      <HeroSection />
      <TrustSection />
      <WhoForSection />
      <ProblemSection />
      <ProofSection />
      <ServicesSection />
      <MidPageCtaSection />
      <WhyMeSection />
      <AboutSection />
      <ResultsSection />
      <TestimonialsSection />
      <InquiryFormSection />
      <FaqSection />
      <FinalCtaSection />
      <FooterSection />
    </main>
  );
};

export default Index;
