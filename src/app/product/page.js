import BuildingFuture from '@/components/Home/BuildingFuture'
import FAQ from '@/components/Home/FAQ'
import Feedback from '@/components/Home/Feedback'
import HowItWorks from '@/components/Home/HowItWorks'
import IndustriesBenefits from '@/components/Home/IndustriesBenefits'
import LatestInsights from '@/components/Home/LatestInsights'
import OurPortfolio from '@/components/Home/OurPortfolio'
import OurServices from '@/components/Home/OurServices'
import Resolving from '@/components/Home/Resolving'
import TechnicalPartner from '@/components/Home/TechnicalPartner'
import WhyZylo from '@/components/Home/WhyZylo'
import ProductHero from '@/components/product/Hero'

export default function ProductPage() {
  return (
    <main>
        <ProductHero/>
        <TechnicalPartner/>
        <BuildingFuture/>
        <div id="product-solutions" tabIndex={-1} className="scroll-mt-24 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#1686B6]"><OurServices/></div>
        <HowItWorks/>
        <WhyZylo/>
        <OurPortfolio/>
        <IndustriesBenefits/>
        <Resolving/>
        <Feedback/>
        <FAQ/>
        <LatestInsights/>
    </main>
  )
}
