import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ThemesSection from "@/components/ThemesSection";
import { SponsorSection, PrizeSection } from "@/components/PrizeSection";
import TimelineSection from "@/components/TimelineSection";
import JudgingSection from "@/components/JudgingSection";
import FAQSection from "@/components/FAQSection";
import RegisterSection from "@/components/RegisterSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ThemesSection />
      <SponsorSection />
      <PrizeSection />
      <TimelineSection />
      <JudgingSection />
      <FAQSection />
      <RegisterSection />
      <Footer />
    </div>
  );
};

export default Index;
