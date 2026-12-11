import { Bricolage_Grotesque, Inter } from "next/font/google";
import Hero from "./Hero";
import ContactChannels from "./ContactChannels";
import ContactForm from "./ContactForm";
import BusinessHours from "./BusinessHours";
import OfficeLocation from "./OfficeLocation";
import QuickAnswers from "./QuickAnswers";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--contact-display" });
const body = Inter({ subsets: ["latin"], variable: "--contact-body" });

export default function ContactPage() {
  return <main id="contact-page" className={[display.variable, body.variable, "min-w-0 overflow-x-clip bg-white font-[family-name:var(--contact-body)] text-[#0D3768] [overflow-wrap:anywhere]"].join(" ")}>
    <Hero />
    <ContactChannels />
    <div className="container mx-auto grid min-w-0 gap-8 px-4 pb-11 sm:px-6 sm:pb-14 lg:grid-cols-[minmax(0,1.8fr)_minmax(0,0.9fr)] lg:items-start lg:gap-10 xl:gap-14">
      <ContactForm />
      <BusinessHours />
    </div>
    <OfficeLocation />
    <QuickAnswers />
  </main>;
}
