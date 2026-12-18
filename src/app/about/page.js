import Hero from "@/components/about/Hero";
import MissionVision from "@/components/about/MissionVision";
import OurCoreValues from "@/components/about/OurCoreValues";
import OurExpertise from "@/components/about/OurExpertise";
import OurJourney from "@/components/about/OurJourney";
import WhoWeAre from "@/components/about/WhoWeAre";
import { WhyZylo } from "@/components/Home/OurServices";
import FAQ from "@/components/about/FAQ";

export const metadata = {
  title: "About Zylo | Connected, Intelligent Enterprises",
  description: "Zylo helps organizations connect ERP, data platforms, and AI-driven automation to make faster, smarter business decisions with confidence.",
};

export default function AboutPage() {
  return <main>
           <Hero />
           <WhoWeAre />
           <MissionVision/>
           <OurCoreValues />
           <OurExpertise/>
           <OurJourney />
           <WhyZylo/>
           <FAQ />
        </main>;
}
