import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { delivery } from "./odooData";
import { Eyebrow, Icon, Section, SectionHeading, focus } from "./OdooUI";

export default function Delivery({ displayClass, activeStep, paused, onJump }) {
  const visual = useRef(null);
  const current = delivery[activeStep];
  useLayoutEffect(() => {
    if (paused) return;
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => { gsap.fromTo(visual.current, { opacity: .25, y: 12 }, { opacity: 1, y: 0, duration: .5, ease: "power2.out" }); });
    return () => media.revert();
  }, [activeStep, paused]);

  return <Section data-od-section data-od-delivery aria-labelledby="delivery-heading" className="border-y border-sky-100 bg-[#eef5fa]">
    <SectionHeading eyebrow="A practical path forward" title="From the first workflow to a shared way of working." text="Build the implementation plan around your processes, your records, and the people who will use the system." displayClass={displayClass} id="delivery-heading" />
    <div className="grid items-start gap-9 lg:grid-cols-[.85fr_1.15fr] lg:gap-16 xl:gap-20">
      <div className="relative pl-6 sm:pl-8"><div className="absolute inset-y-8 left-0 w-px bg-sky-200" aria-hidden="true"><div data-od-delivery-line className="h-full origin-top bg-sky-500" /></div>
        {delivery.map((step,index) => <article data-od-step key={step.key} id={`delivery-${step.key}`} tabIndex={-1} className="relative min-w-0 scroll-mt-28 pb-5 outline-none last:pb-0"><span data-od-step-dot aria-hidden="true" className={`absolute top-8 -left-[28px] size-[9px] rounded-full ring-4 ring-[#eef5fa] sm:-left-[36px] ${index === activeStep ? "bg-sky-500" : "bg-sky-200"}`} /><div className={`rounded-2xl border bg-white p-6 sm:p-7 ${index === activeStep ? "border-sky-300 shadow-[0_12px_35px_-26px_#07598570]" : "border-slate-200"}`}><div className="mb-4 flex items-center justify-between gap-3"><span className="text-[10px] font-semibold tracking-[.13em] text-sky-700">PHASE 0{index+1}</span><Icon name="route" className="size-4 text-slate-300" /></div><h3 className={`${displayClass} text-[clamp(27px,2.7vw,37px)] leading-tight font-medium tracking-[-.04em]`}>{step.title}</h3><p className="mt-3 max-w-[470px] text-sm leading-[1.85] text-slate-600">{step.text}</p><p className="mt-4 flex items-start gap-2.5 border-t border-slate-100 pt-4 text-[11px] leading-relaxed font-medium text-sky-700"><Icon name="check" className="mt-px size-3.5 shrink-0" />{step.output}</p></div></article>)}
      </div>
      <div data-od-delivery-visual className="sticky top-[max(125px,16svh)] hidden overflow-hidden rounded-[22px] bg-[#0b293e] p-7 text-white lg:order-first lg:block xl:p-9">
        <div className="flex items-center justify-between gap-4 border-b border-white/15 pb-5"><p className="text-[9px] font-semibold tracking-[.13em] text-slate-400 uppercase">Your implementation roadmap</p><span className="shrink-0 rounded-md bg-white/10 px-2.5 py-1 text-[10px] text-sky-200">0{activeStep+1} / 05</span></div>
        <div ref={visual} className="py-7"><Eyebrow light>People, processes & records</Eyebrow><p className={`${displayClass} mt-5 text-[clamp(30px,3vw,44px)] leading-tight font-medium tracking-[-.04em]`}>{current.title}</p><p className="mt-3 max-w-[300px] text-xs leading-relaxed text-slate-300">{current.output}</p></div>
        <nav aria-label="Jump to a delivery phase" className="space-y-2">{delivery.map((step,index) => <a data-od-roadmap-stage key={step.key} href={`#delivery-${step.key}`} onClick={event=>onJump(event,`delivery-${step.key}`)} aria-current={index === activeStep ? "step" : undefined} className={`flex min-h-12 items-center gap-4 rounded-lg border px-4 py-3 text-xs ${index === activeStep ? "border-sky-300/40 bg-sky-300/10 text-white" : "border-white/10 text-slate-400 hover:border-white/30 hover:text-white"} ${focus}`}><span className={`grid size-6 shrink-0 place-items-center rounded-full text-[9px] ${index<=activeStep ? "bg-sky-300 text-sky-950" : "bg-white/10 text-slate-400"}`}>{index+1}</span><span>{step.title}</span><Icon className="ml-auto size-3.5 shrink-0" /></a>)}</nav>
      </div>
    </div>
  </Section>;
}
