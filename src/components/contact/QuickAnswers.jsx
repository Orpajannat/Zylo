import Link from "next/link";
import ContactMotion from "./ContactMotion";
import ContactIcon from "./ContactIcon";

const LINKS = [
  { title: "Find a quick answer", copy: "Browse our frequently asked questions.", label: "View FAQs", href: "/#faq", icon: "question" },
  { title: "Explore the possibilities", copy: "Get to know our services and solutions.", label: "Explore services", href: "https://zylo-lab.com/services/", icon: "grid" },
  { title: "Meet Zylo", copy: "Learn more about the team behind the work.", label: "Learn about Zylo", href: "https://zylo-lab.com/about/", icon: "people" },
];

export default function QuickAnswers() {
  return <ContactMotion aria-labelledby="contact-answers-heading" className="container mx-auto min-w-0 px-4 py-11 sm:px-6 sm:py-14">
    <div data-contact-reveal className="mb-6 flex min-w-0 flex-wrap items-end justify-between gap-4"><h2 id="contact-answers-heading" className="max-w-[22ch] font-[family-name:var(--contact-display)] text-[clamp(1.8rem,3vw,2.7rem)] font-semibold leading-[1.1] tracking-tight [overflow-wrap:anywhere]">A little clarity <span className="text-[#0086BA]">before we talk.</span></h2><p className="max-w-xs text-sm leading-7 text-[#55758D]">Need a quick answer? Start here.</p></div>
    <div className="grid min-w-0 gap-4 md:grid-cols-3">
      {LINKS.map((item) => <div key={item.title} data-contact-reveal className="min-w-0"><Link data-contact-hover href={item.href} className="group grid h-full min-w-0 grid-cols-[1.5rem_1fr] items-start gap-x-3 rounded-2xl border border-[#8DD3F0] bg-[#E5F7FF] p-4 transition-[border-color,box-shadow] hover:border-[#8FC7E1] hover:shadow-[0_12px_35px_-25px_rgba(23,80,143,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1686B6] motion-reduce:transition-none md:flex md:flex-col md:items-stretch md:p-6"><ContactIcon type={item.icon} className="row-span-2 size-6 text-[#17508F] md:mb-5" /><h3 className="col-start-2 min-w-0 text-sm font-semibold leading-6 text-[#17508F] [overflow-wrap:anywhere]">{item.title}</h3><p className="col-start-2 mt-2 hidden text-xs leading-6 text-[#5B788E] md:block">{item.copy}</p><span className="col-start-2 mt-1 flex min-h-8 w-full min-w-0 max-w-full items-center justify-between gap-3 text-xs font-semibold text-[#176F99] md:mt-auto md:min-h-11 md:pt-4"><span className="min-w-0 break-words">{item.label}</span><ContactIcon type="arrow" className="size-4 shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none" /></span></Link></div>)}
    </div>
    <div className="mt-9 h-px overflow-hidden bg-[#DEEBF4]" aria-hidden="true"><div data-contact-progress className="h-full origin-left bg-[#00AEEF]" /></div>
  </ContactMotion>;
}
