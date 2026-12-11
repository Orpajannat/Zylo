import BuildingFuture from "@/components/Home/BuildingFuture";
import Feedback from "@/components/Home/Feedback";
import FAQ from "@/components/Home/FAQ";
import Hero from "@/components/Home/Hero";
import HowItWorks from "@/components/Home/HowItWorks";
import IndustriesBenefits from "@/components/Home/IndustriesBenefits";
import LatestInsights from "@/components/Home/LatestInsights";
import OurPortfolio from "@/components/Home/OurPortfolio";
import OurServices from "@/components/Home/OurServices";
import Resolving from "@/components/Home/Resolving";
import TechnicalPartner from "@/components/Home/TechnicalPartner";
import WhyZylo from "@/components/Home/WhyZylo";

export default function Home() {
  return (
    <div>
      <main>
        <Hero />
        <TechnicalPartner/>
        <BuildingFuture/>
        <OurServices/>
        <HowItWorks/>
        <WhyZylo/>
        <OurPortfolio/>
        <IndustriesBenefits/>
        <Resolving/>
        <Feedback/>
        <FAQ/>
        <LatestInsights/>
      </main>
    </div>
  );
}
