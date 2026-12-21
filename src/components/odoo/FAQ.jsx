import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import Link from "next/link";
import { faqs } from "./odooData";
import { focus, Icon, Section, SectionHeading } from "./OdooUI";

export default function FAQ({ displayClass, paused }) {
  const root=useRef(null);
  useLayoutEffect(()=>{
    if(paused)return;
    const media=gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)",()=>{
      const context=gsap.context(()=>{},root.current);
      const rows=Array.from(root.current.querySelectorAll("details"));
      const animate=event=>{
        if(!event.currentTarget.open)return;
        const answer=event.currentTarget.querySelector("[data-od-answer]");
        context.add(()=>gsap.fromTo(answer,{opacity:0,y:9},{opacity:1,y:0,duration:.4,ease:"power2.out",overwrite:true}));
      };
      rows.forEach(row=>row.addEventListener("toggle",animate));
      return()=>{rows.forEach(row=>row.removeEventListener("toggle",animate));context.revert();};
    },root.current);
    return()=>media.revert();
  },[paused]);
  return <Section data-od-section aria-labelledby="faq-heading" className="bg-[#f8f7f4]"><div className="grid items-start gap-9 lg:grid-cols-[.75fr_1.25fr] lg:gap-16"><div className="lg:sticky lg:top-32"><SectionHeading eyebrow="Before the next step" title="A clearer start to your Odoo journey." displayClass={displayClass} id="faq-heading" /><p data-od-reveal className="max-w-[320px] text-sm leading-[1.9] text-slate-600">Have a question about your processes or the implementation scope?</p><Link data-od-reveal href="/contact?interest=Odoo%20ERP#contact-form" className={`mt-4 inline-flex min-h-12 items-center gap-5 text-sm font-semibold text-sky-700 ${focus}`}>Talk with our team<Icon className="size-4" /></Link></div>
    <div ref={root} className="space-y-3">{faqs.map(item=><details data-od-accordion key={item.question} name="odoo-faq" className="group min-w-0 rounded-xl border border-slate-200 bg-white px-5 sm:px-6"><summary className={`flex min-h-20 cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-5 text-sm leading-relaxed font-medium text-slate-800 marker:content-none [&::-webkit-details-marker]:hidden sm:text-base ${focus}`}><span className="min-w-0">{item.question}</span><span className="relative grid size-7 shrink-0 place-items-center rounded-full border border-slate-200 bg-slate-50 text-[#714b67] group-open:border-[#cfb8c8] group-open:bg-[#f5edf3]"><span className="h-px w-2.5 bg-current" /><span className="absolute h-2.5 w-px bg-current transition-transform duration-300 group-open:rotate-90 motion-reduce:transition-none" /></span></summary><div data-od-answer className="max-w-[760px] pr-2 pb-6 text-sm leading-[1.9] text-slate-600 sm:pr-10">{item.answer}</div></details>)}</div>
  </div></Section>;
}
