import Footer from "@components/layout/Footer";
import LandingHero from "@components/landing/LandingHero";
import OutcomeBandsSection from "@components/landing/OutcomeBandsSection";
import ShowcaseSection from "@components/landing/ShowcaseSection";
import QualityStandardsSection from "@components/landing/QualityStandardsSection";
import FaqSection from "@components/landing/FaqSection";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-white font-['Hanken_Grotesk'] text-slate-900 text-base">
      <LandingHero />
      <OutcomeBandsSection />
      <ShowcaseSection />
      <QualityStandardsSection />
      <FaqSection />
      <Footer variant="dark" />
    </div>
  );
};

export default LandingPage;
